'use client';

import { useState } from 'react';
import { Vehicle } from '@/lib/adapters/types';
import { performSearch } from '@/app/actions';
import { sanitizarEnlace } from '@/lib/utils/linkSanitizer';

export default function Home() {
  const [presupuesto, setPresupuesto] = useState<string>('');
  const [texto, setTexto] = useState<string>('');
  const [marca, setMarca] = useState<string>('');
  const [anoMinimo, setAnoMinimo] = useState<string>('');
  const [resultados, setResultados] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [fallaAdapters, setFallaAdapters] = useState<string[]>([]);
  const [paginaActual, setPaginaActual] = useState<number>(0);
  const [ordenarPor, setOrdenarPor] = useState<keyof Vehicle>('price');
  const [ordenAsc, setOrdenAsc] = useState<boolean>(true);
  const [totalPaginas, setTotalPaginas] = useState<number>(0);
  const [todosLosResultados, setTodosLosResultados] = useState<Vehicle[]>([]); // para paginación y ordenamiento del lado del cliente

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setFallaAdapters([]);
    setPaginaActual(0); // resetear página al buscar
    try {
      const vehiculos = await performSearch({
        maxPrice: presupuesto ? Number(presupuesto) : undefined,
        q: texto,
        marca,
        minYear: anoMinimo ? Number(anoMinimo) : undefined
      });
      setTodosLosResultados(vehiculos);
      setTotalPaginas(Math.ceil(vehiculos.length / 10)); // 10 por página
    } catch (err: any) {
      setError(err.message ?? 'Error desconocido');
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

  // Ordenar resultados del lado del cliente
  const resultadosOrdenados = [...todosLosResultados].sort((a, b) => {
    const valA = a[ordenarPor];
    const valB = b[ordenarPor];

    if (valA !== valB) {
      if (typeof valA === 'string' || typeof valB === 'string') {
        return ordenAsc
          ? String(valA).localeCompare(String(valB))
          : -String(valA).localeCompare(String(valB));
      }
      return ordenAsc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
    }

    // Desempates fijos (como en sorter.ts)
    if (a.year !== b.year) {
      return ordenAsc ? (b.year ?? 0) - (a.year ?? 0) : (a.year ?? 0) - (b.year ?? 0);
    }
    if (a.mileage !== b.mileage) {
      return ordenAsc ? (a.mileage ?? 0) - (b.mileage ?? 0) : (b.mileage ?? 0) - (a.mileage ?? 0);
    }
    if (a.title !== b.title) {
      return ordenAsc ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title);
    }
    return ordenAsc ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id);
  });

  const resultadosPaginados = resultadosOrdenados.slice(paginaActual * 10, (paginaActual + 1) * 10);

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6>Buscador de Autos México</h1>
      <form onSubmit={handleSearch} className="mb-6 flex flex-col sm:flex-row gap-4>
        <div className="flex-1 min-w-[180px]>
          <label className="block text-sm font-medium mb-1>Presupuesto máximo (MXN)</label>
          <input
            type="number"
            value={presupuesto}
            onChange={(e) => setPresupuesto(e.target.value)}
            placeholder="Presupuesto máximo (MXN)"
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500
            disabled={loading}
          />
        </div>
        <div className="flex-1 min-w-[180px]>
          <label className="block text-sm font-medium mb-1>Marca, modelo o palabra clave</label>
          <input
            type="text"
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Marca, modelo o palabra clave"
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500
            disabled={loading}
          />
        </div>
        <div className="flex-1 min-w-[180px]>
          <label className="block text-sm font-medium mb-1>Marca (opcional)</label>
          <input
            type="text"
            value={marca}
            onChange={(e) => setMarca(e.target.value)}
            placeholder="Marca (opcional)"
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500
            disabled={loading}
          />
        </div>
        <div className="flex-1 min-w-[180px]>
          <label className="block text-sm font-medium mb-1>Año mínimo (opcional)</label>
          <input
            type="number"
            value={anoMinimo}
            onChange={(e) => setAnoMinimo(e.target.value)}
            placeholder="Año mínimo (ej. 2020)"
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500
            disabled={loading}
          />
          {anoMinimo && !/^\d*$/.test(anoMinimo) && (
            <p className="text-red-500 text-sm mt-1>Ingrese un año válido</p>
          )}
        </div>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-800 disabled:opacity-50
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      <div className="mb-4 flex flex-wrap gap-4>
        <label className="text-sm font-medium mb-1>Ordenar por:</label>
        <div className="flex flex-row gap-2>
          {[['price', 'Precio'], ['year', 'Año'], ['mileage', 'Kilometraje'], ['title', 'Título']].map(([campo, label]) => (
            <button
              key={campo}
              onClick={() => {
                setOrdenarPor(campo as keyof Vehicle);
                setOrdenAsc(!ordenAsc); // toggle dirección
              }}
              className={px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-sm font-medium ${ordenarPor === campo && ordenAsc ? 'bg-blue-100' : ''} ${ordenarPor === campo && !ordenAsc ? 'bg-blue-50' : ''}}
            >
              {label} {ordenarPor === campo ? (ordenAsc ? '↑' : '↓') : ''}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="p-4 mb-4 bg-red-50 bg-red-100 text-red-700 rounded>
          {error}
        </div>
      )}

      {fallaAdapters.length > 0 && (
        <div className="p-4 mb-4 bg-yellow-50 bg-yellow-100 text-yellow-700 rounded>
          Algunas fuentes no pudieron consultarse. Se muestran resultados disponibles.
        </div>
      )}

      {!loading && todosLosResultados.length === 0 && !error && (
        <div className="text-center py-8>
          <p className="text-gray-600>No se encuentran vehículos con los criterios de búsqueda. Vuelve a intentar con nuevos criterios de búsqueda.</p>
        </div>
      )}

      {!loading && todosLosResultados.length > 0 && (
        <div className="overflow-x-auto>
          <table className="min-w-full bg-white border border-gray-200>
            <thead>
              <tr className="bg-gray-50>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500>Auto</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500>Año</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500>Precio</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500>Ubicación</th>
                <th className="px-4 py-2 text-left text-sm font-medium text-gray-500>Recomendación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200>
              {resultadosPaginados.map((v) => (
                <tr key={v.id} className="hover:bg-gray-50>
                  <td className="px-4 py-2>
                    <a
                      href={sanitizarEnlace(v.link)}
                      target="_blank"
                      rel="noreferrer noopener
                    >
                      {v.title}
                    </a>
                  </td>
                  <td className="px-4 py-2>{v.year ?? 'No especificado'}</td>
                  <td className="px-4 py-2>${v.price.toLocaleString()}</td>
                  <td className="px-4 py-2>{v.location ?? 'No especificado'}</td>
                  <td className="px-4 py-2>{getRecommendationBadge(v.recommendation)}</td>
                </tr
              ))}
            </tbody
          </table

          <div className="flex justify-between items-center mt-4 text-sm text-gray-500>
            <span>
              Página {paginaActual + 1} de {totalPaginas === 0 ? 1 : totalPaginas}
            </span>
            <div className="flex space-x-2>
              <button
                onClick={() => setPaginaActual(paginaActual > 0 ? paginaActual - 1 : 0)}
                disabled={paginaActual === 0}
                className="px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded
              >
                Anterior
              </button>
              <button
                onClick={() => setPaginaActual(paginaActual < totalPaginas - 1 ? paginaActual + 1 : paginaActual)}
                disabled={paginaActual === totalPaginas - 1}
                className="px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded
              >
                Siguiente
              </button
            </div
          </div
        </div
      )}
    </main>
  );
}
