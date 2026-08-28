export interface Vehicle {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  mileage: number; // in km
  price: number; // in MXN
  imageUrl: string | null;
  link: string;
  platform: string; // "MercadoLibre" | "Kavak" | "SemiNuevos" | "TREFA"
  location: string; // State or city in Mexico
  publicationDate: string; // ISO format (YYYY-MM-DD) or human readable
  referencePrice: number | null;
  priceDiffPercentage: number | null;
  recommendation: 'excellent' | 'good' | 'market' | 'overpriced' | 'none';
}

export interface SearchQuery {
  q: string;          // General text query (e.g., "mustang" or "autos")
  maxPrice?: number;  // Budget upper limit (RF-03)
  minYear?: number;   // Minimum year
  maxMileage?: number;// Maximum mileage in km
  brand?: string;     // Specific brand filter
  location?: string;  // Location / state
}

export interface VehicleAdapter {
  name: string;
  search(query: SearchQuery): Promise<Vehicle[]>;
}

export interface SearchResponse {
  results: Vehicle[];
  errors: Array<{
    platform: string;
    message: string;
  }>;
}
