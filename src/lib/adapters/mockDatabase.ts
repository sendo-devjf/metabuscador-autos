import { Vehicle, SearchQuery } from './types';
import { calculateValuation } from '../valuation';

export interface BaseMockVehicle {
  brand: string;
  model: string;
  year: number;
  price: number; // base price in MXN
  mileage: number; // base mileage in km
  imageUrl: string;
}

export const BASE_VEHICLES: BaseMockVehicle[] = [
  {
    brand: "Ford",
    model: "Mustang",
    year: 2020,
    price: 520000,
    mileage: 48000,
    imageUrl: "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=600&q=80"
  },
  {
    brand: "Nissan",
    model: "Versa",
    year: 2021,
    price: 210000,
    mileage: 55000,
    imageUrl: "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&q=80"
  },
  {
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    price: 265000,
    mileage: 62000,
    imageUrl: "https://images.unsplash.com/photo-1621007947382-ca3407c243b2?w=600&q=80"
  },
  {
    brand: "Volkswagen",
    model: "Jetta",
    year: 2019,
    price: 230000,
    mileage: 72000,
    imageUrl: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=600&q=80"
  },
  {
    brand: "Honda",
    model: "Civic",
    year: 2021,
    price: 340000,
    mileage: 42000,
    imageUrl: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=600&q=80"
  },
  {
    brand: "Mazda",
    model: "3",
    year: 2022,
    price: 310000,
    mileage: 35000,
    imageUrl: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600&q=80"
  },
  {
    brand: "Kia",
    model: "Rio",
    year: 2020,
    price: 185000,
    mileage: 60000,
    imageUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80"
  },
  {
    brand: "Chevrolet",
    model: "Aveo",
    year: 2018,
    price: 145000,
    mileage: 80000,
    imageUrl: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=600&q=80"
  },
  {
    brand: "Honda",
    model: "CR-V",
    year: 2019,
    price: 395000,
    mileage: 68000,
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80"
  },
  {
    brand: "Nissan",
    model: "March",
    year: 2022,
    price: 180000,
    mileage: 30000,
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80"
  },
  {
    brand: "Toyota",
    model: "RAV4",
    year: 2021,
    price: 435000,
    mileage: 48000,
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80"
  },
  {
    brand: "Volkswagen",
    model: "Tiguan",
    year: 2020,
    price: 375000,
    mileage: 58000,
    imageUrl: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80"
  },
  {
    brand: "BMW",
    model: "Serie 3",
    year: 2020,
    price: 490000,
    mileage: 50000,
    imageUrl: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80"
  },
  {
    brand: "Seat",
    model: "Ibiza",
    year: 2021,
    price: 245000,
    mileage: 40000,
    imageUrl: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=600&q=80"
  },
  {
    brand: "Hyundai",
    model: "Grand i10",
    year: 2022,
    price: 175000,
    mileage: 32000,
    imageUrl: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80"
  }
];

export function getMockVehicles(platform: 'Kavak' | 'SemiNuevos' | 'TREFA', query: SearchQuery): Vehicle[] {
  const list = BASE_VEHICLES.map((v, index) => {
    let price = v.price;
    let mileage = v.mileage;
    let year = v.year;
    let location = 'CDMX';
    const id = `${platform.toLowerCase()}-${index + 1}`;
    let link = '';
    
    // Customize based on platform
    if (platform === 'Kavak') {
      // Kavak: newer, slightly more expensive, lower mileage
      year = Math.min(2025, v.year + 1);
      price = Math.round(v.price * 1.06); // 6% premium
      mileage = Math.round(v.mileage * 0.8); // 20% less mileage
      const locations = ['CDMX (Santa Fe)', 'Edo. de México (Lerma)', 'Jalisco (Plaza Patria)', 'Nuevo León (San Pedro)'];
      location = locations[index % locations.length];
      const titleSlug = `${v.brand.toLowerCase()}-${v.model.toLowerCase()}-${year}`.replace(/\s+/g, '-');
      link = `https://www.kavak.com/mx/auto-usado-${titleSlug}-${id}`;
    } else if (platform === 'SemiNuevos') {
      // SemiNuevos: slightly older, regular mileage, normal pricing, sometimes bargain!
      year = Math.max(2015, v.year - (index % 3)); // wider variance
      price = Math.round(v.price * (0.95 + (index % 3) * 0.03)); // some cheaper, some more
      mileage = Math.round(v.mileage * (1.0 + (index % 3) * 0.15)); // higher mileage
      const locations = ['Puebla', 'Querétaro', 'CDMX', 'Jalisco', 'Nuevo León', 'Veracruz'];
      location = locations[index % locations.length];
      const titleSlug = `${v.brand.toLowerCase()}-${v.model.toLowerCase()}`.replace(/\s+/g, '-');
      link = `https://www.seminuevos.com/auto/usado/${titleSlug}/${year}/${id}`;
    } else {
      // TREFA: specializes in premium feeling, varying locations, has excellent offers!
      year = v.year;
      // Some bargains! 15% discount for index 0 (Mustang), 8% discount for index 4, etc.
      const discount = index % 5 === 0 ? 0.84 : (index % 4 === 0 ? 0.92 : 0.98);
      price = Math.round(v.price * discount);
      mileage = Math.round(v.mileage * (0.9 + (index % 3) * 0.05));
      const locations = ['CDMX', 'Monterrey', 'Guadalajara', 'Querétaro'];
      location = locations[index % locations.length];
      const titleSlug = `${v.brand.toLowerCase()}-${v.model.toLowerCase()}`.replace(/\s+/g, '-');
      link = `https://www.trefa.mx/autos/${titleSlug}-${year}-${id}`;
    }

    const valuation = calculateValuation(v.brand, v.model, year, mileage, price);

    // Create unique-ish title
    const title = `${v.brand} ${v.model} ${year}`;

    // Publish date: some days ago
    const daysAgo = (index * 2) + 1;
    const pubDate = new Date();
    pubDate.setDate(pubDate.getDate() - daysAgo);
    const publicationDate = pubDate.toISOString().split('T')[0];

    return {
      id,
      title,
      brand: v.brand,
      model: v.model,
      year,
      mileage,
      price,
      imageUrl: v.imageUrl,
      link,
      platform,
      location,
      publicationDate,
      ...valuation
    } as Vehicle;
  });

  // Filter based on SearchQuery
  return list.filter(v => {
    // Search query match (brand, model, or title)
    if (query.q && query.q !== 'autos' && query.q !== '') {
      const qNorm = query.q.toLowerCase().trim();
      const titleNorm = v.title.toLowerCase();
      const brandNorm = v.brand.toLowerCase();
      const modelNorm = v.model.toLowerCase();
      
      const match = titleNorm.includes(qNorm) || brandNorm.includes(qNorm) || modelNorm.includes(qNorm);
      if (!match) return false;
    }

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
}
