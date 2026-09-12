'use server';

import { searchAll } from '@/lib/search';
import { SearchQuery, Vehicle } from '@/lib/adapters/types';

export async function performSearch(query: SearchQuery): Promise<Vehicle[]> {
  try {
    const resultado = await searchAll(query);
    // En desarrollo, podríamos registrar fallaAdapters
    // En producción, lo ignoramos para no molestar al usuario
    return resultado.vehiculos;
  } catch (error) {
    // Error de validación de entrada (presupuesto, año, etc.)
    // Lo lanzamos para que la UI lo maneje (por ejemplo, con useState o useFormState)
    throw error;
  }
}
