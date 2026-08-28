import { Vehicle, VehicleAdapter, SearchQuery } from './types';
import { calculateValuation } from '../valuation';

export class MercadoLibreAdapter implements VehicleAdapter {
  name = 'MercadoLibre';

  async search(query: SearchQuery): Promise<Vehicle[]> {
    try {
      // Direct endpoint requested by the user:
      // https://api.mercadolibre.com/sites/MLM/search?q=autos
      // We will append or customize the search term based on query.q (defaulting to 'autos' if empty)
      const searchTerm = query.q && query.q.trim() !== '' ? query.q : 'autos';
      const url = `https://api.mercadolibre.com/sites/MLM/search?q=${encodeURIComponent(searchTerm)}`;
      
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000); // 5-second timeout as required by RF-08
      
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'application/json'
        },
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`Error de red en MercadoLibre: HTTP ${response.status}`);
      }

      const data = await response.json();
      
      if (!data || !Array.isArray(data.results)) {
        return [];
      }

      const rawResults = data.results;
      
      const vehicles: Vehicle[] = rawResults.map((item: any) => {
        const attributes = item.attributes || [];
        
        const getAttributeValue = (id: string): string => {
          const attr = attributes.find((a: any) => a.id === id);
          return attr ? attr.value_name || '' : '';
        };

        const getAttributeNumber = (id: string): number => {
          const attr = attributes.find((a: any) => a.id === id);
          if (!attr) return 0;
          if (attr.value_struct && typeof attr.value_struct.number === 'number') {
            return attr.value_struct.number;
          }
          const cleanStr = (attr.value_name || '').replace(/[^0-9]/g, '');
          const val = parseInt(cleanStr, 10);
          return isNaN(val) ? 0 : val;
        };

        const brand = getAttributeValue('BRAND') || 'No especificado';
        const model = getAttributeValue('MODEL') || 'No especificado';
        
        // Year attributes can be VEHICLE_YEAR or just YEAR
        const year = getAttributeNumber('VEHICLE_YEAR') || getAttributeNumber('YEAR') || 2020;
        
        // Mileage is represented by KILOMETERS
        const mileage = getAttributeNumber('KILOMETERS') || 0;
        const price = item.price || 0;
        
        // Enrich with our local Libro Azul / Valuation engine
        const valuation = calculateValuation(brand, model, year, mileage, price);

        // Convert the default 160x120 thumbnail to standard high-quality version
        let imageUrl = item.thumbnail || null;
        if (imageUrl && imageUrl.includes('I.jpg')) {
          imageUrl = imageUrl.replace('I.jpg', 'O.jpg');
        }

        // Location - State / City
        const location = item.address ? `${item.address.state_name || ''} ${item.address.city_name || ''}`.trim() : 'México';

        // Publication date calculation
        let publicationDate = new Date().toISOString().split('T')[0];
        if (item.stop_time) {
          // Estimate registration date (MercadoLibre listings usually run for 30 days)
          const stop = new Date(item.stop_time);
          const start = new Date(stop.getTime() - 30 * 24 * 60 * 60 * 1000);
          publicationDate = start.toISOString().split('T')[0];
        }

        return {
          id: `mlm-${item.id}`,
          title: item.title || `${brand} ${model} ${year}`,
          brand,
          model,
          year,
          mileage,
          price,
          imageUrl,
          link: item.permalink || `https://articulo.mercadolibre.com.mx/MLM-${item.id}`,
          platform: 'MercadoLibre',
          location: location || 'México',
          publicationDate,
          ...valuation
        };
      });

      // Filter results at the adapter level (additional safety)
      return vehicles.filter(v => {
        // Filter by budget (RF-03)
        if (query.maxPrice && v.price > query.maxPrice) return false;
        
        // Filter by year
        if (query.minYear && v.year < query.minYear) return false;
        
        // Filter by mileage
        if (query.maxMileage && v.mileage > query.maxMileage) return false;

        // Filter by brand
        if (query.brand && !v.brand.toLowerCase().includes(query.brand.toLowerCase())) return false;

        // Filter by location
        if (query.location && !v.location.toLowerCase().includes(query.location.toLowerCase())) return false;

        return true;
      });

    } catch (error: any) {
      console.error('MercadoLibreAdapter failed:', error.message || error);
      throw error; // Re-throw so index orchestrator can isolate the failure
    }
  }
}
