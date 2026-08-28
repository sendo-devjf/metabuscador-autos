import { Vehicle, VehicleAdapter, SearchQuery } from './types';
import { getMockVehicles } from './mockDatabase';

export class SemiNuevosAdapter implements VehicleAdapter {
  name = 'SemiNuevos';

  async search(query: SearchQuery): Promise<Vehicle[]> {
    // Simulate slight API latency (e.g., 300ms) for realistic behavior
    await new Promise(resolve => setTimeout(resolve, 300));
    
    try {
      return getMockVehicles('SemiNuevos', query);
    } catch (error: any) {
      console.error('SemiNuevosAdapter failed:', error.message || error);
      throw error;
    }
  }
}
