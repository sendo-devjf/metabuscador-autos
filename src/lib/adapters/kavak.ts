import { Vehicle, VehicleAdapter, SearchQuery } from './types';
import { getMockVehicles } from './mockDatabase';

export class KavakAdapter implements VehicleAdapter {
  name = 'Kavak';

  async search(query: SearchQuery): Promise<Vehicle[]> {
    // Simulate slight API latency (e.g., 200ms) for realistic behavior
    await new Promise(resolve => setTimeout(resolve, 200));
    
    try {
      return getMockVehicles('Kavak', query);
    } catch (error: any) {
      console.error('KavakAdapter failed:', error.message || error);
      throw error;
    }
  }
}
