'use client';

import { useState } from 'react';
import { Vehicle } from '@/lib/adapters/types';
import { performSearch } from './actions';

export default function Home() {
  const [budget, setBudget] = useState<string>('');
  const [results, setResults] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const vehicles = await performSearch({ q: 'autos', maxPrice: parseInt(budget) });
      setResults(vehicles);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const getRecommendationBadge = (rec: Vehicle['recommendation']) => {
    switch (rec) {
      case 'excellent': return <span className="px-2 py-1 bg-green-500 text-white rounded text-xs font-bold">Excelente Oferta</span>;
      case 'good': return <span className="px-2 py-1 bg-blue-500 text-white rounded text-xs font-bold">Buena Oferta</span>;
      case 'overpriced': return <span className="px-2 py-1 bg-red-500 text-white rounded text-xs font-bold">Sobreprecio</span>;
      default: return <span className="px-2 py-1 bg-gray-500 text-white rounded text-xs font-bold">Precio Mercado</span>;
    }
  };

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">Buscador de Autos México</h1>
      <form onSubmit={handleSearch} className="mb-6 flex gap-4">
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(e.target.value)}
          placeholder="Presupuesto máximo (MXN)"
          className="border p-2 rounded flex-grow"
        />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      <table className="min-w-full bg-white border">
        <thead>
          <tr>
            <th className="border p-2">Auto</th>
            <th className="border p-2">Año</th>
            <th className="border p-2">Precio</th>
            <th className="border p-2">Estado</th>
            <th className="border p-2">Recomendación</th>
          </tr>
        </thead>
        <tbody>
          {results.map((v) => (
            <tr key={v.id}>
              <td className="border p-2">
                <a href={v.link} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline">{v.title}</a>
              </td>
              <td className="border p-2">{v.year}</td>
              <td className="border p-2">${v.price.toLocaleString()}</td>
              <td className="border p-2">{v.location}</td>
              <td className="border p-2">{getRecommendationBadge(v.recommendation)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
