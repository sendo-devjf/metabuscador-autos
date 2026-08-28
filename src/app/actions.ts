'use server';

import { searchAll } from '@/lib/search';
import { SearchQuery, Vehicle } from '@/lib/adapters/types';

export async function performSearch(query: SearchQuery): Promise<Vehicle[]> {
    return await searchAll(query);
}
