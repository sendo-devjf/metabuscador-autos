import { Vehicle, SearchQuery } from './adapters/types';
import { MercadoLibreAdapter } from './adapters/mercadolibre';
import { KavakAdapter } from './adapters/kavak';
import { SemiNuevosAdapter } from './adapters/seminuevos';

const adapters = [
  new MercadoLibreAdapter(),
  new KavakAdapter(),
  new SemiNuevosAdapter()
];

export async function searchAll(query: SearchQuery): Promise<Vehicle[]> {
  const results = await Promise.allSettled(
    adapters.map(adapter => adapter.search(query))
  );

  const successfulResults: Vehicle[] = [];
  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      successfulResults.push(...result.value);
    } else {
      console.error(`Adapter ${adapters[index].name} failed:`, result.reason);
    }
  });

  // Sort by price ascending as default for budget buyers
  return successfulResults.sort((a, b) => a.price - b.price);
}
