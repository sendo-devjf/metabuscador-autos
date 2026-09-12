import { Vehicle, SearchQuery } from './adapters/types';
import { MercadoLibreAdapter } from './adapters/mercadolibre';
import { KavakAdapter } from './adapters/kavak';
import { SemiNuevosAdapter } from './adapters/seminuevos';
import { filterByPresupuesto, filterByTexto, filterPorMarca, filterPorAno } from './filters';
import { validarPresupuesto, validarAnoMinimo, normalizarYValidarTexto } from './utils/validation';
import { calcularValorReferencia, generarRecomendacion } from './valuation';
import { ordenarVehiculos } from './sorter';
import { paginarResultados } from './paginator';

const adapters = [
  new MercadoLibreAdapter(),
  new KavakAdapter(),
  new SemiNuevosAdapter()
];

export async function searchAll(query: SearchQuery): Promise<{
  vehiculos: Vehicle[];
  paginaActual: number;
  totalPaginas: number;
  fallaAdapters: string[]
}> {
  // Validar entradas
  const validacionPresupuesto = validarPresupuesto(query.maxPrice);
  if (!validacionPresupuesto.esValido) {
    throw new Error(validacionPresupuesto.mensaje);
  }

  const validacionAno = validarAnoMinimo(query.minYear, new Date().getFullYear());
  if (!validacionAno.esValido) {
    throw new Error(validacionAno.mensaje);
  }

  const textoNormalizado = normalizarYValidarTexto(query.q ?? '');

  // Aplicar filtros como AND
  let filtrados: Vehicle[] = [];

  // Primero, obtener resultados de todos los adaptadores
  const results = await Promise.allSettled(
    adapters.map(adapter => adapter.search({
      q: textoNormalizado,
      maxPrice: query.maxPrice,
      minYear: query.minYear,
      maxMileage: query.maxMileage,
      brand: query.marca,
      location: query.ubicacion
    }))
  );

  const successfulResults: Vehicle[] = [];
  const fallaAdapters: string[] = [];

  results.forEach((result, index) => {
    if (result.status === 'fulfilled') {
      successfulResults.push(...result.value);
    } else {
      const adapterName = adapters[index]?.name || Desconocido_${index};
      fallaAdapters.push(adapterName);
      console.error(Adapter ${adapterName} failed:, result.reason);
    }
  });

  // Aplicar filtros en orden
  filtrados = filterByPresupuesto(successfulResults, query.maxPrice ?? 0);
  filtrados = filterByTexto(filtrados, textoNormalizado);
  filtrados = filterPorMarca(filtrados, query.marca ?? '');
  filtrados = filterPorAno(filtrados, query.minYear, new Date().getFullYear());

  // Si no hay resultados, devolver vacío
  if (filtrados.length === 0) {
    return {
      vehiculos: [],
      paginaActual: 0,
      totalPaginas: 0,
      fallaAdapters
    };
  }

  // Enriquecer cada vehículo con valor de referencia y recomendación
  const vehiculosConReferencia: Vehicle[] = filtrados.map(v => {
    const valorRef = calcularValorReferencia(filtrados, v);
    const recomendacion = generarRecomendacion(v.price, valorRef);
    return {
      ...v,
      referencePrice: valorRef,
      priceDiffPercentage: valorRef !== null ? ((v.price - valorRef) / valorRef) * 100 : null,
      recommendation: recomendacion !== 'none' ? recomendacion : v.recommendation
    };
  });

  // Ordenar por precio ascendente por defecto (pero preparado para otros campos)
  const ordenados = ordenarVehiculos(vehiculosConReferencia, 'price', true);

  // Paginar
  const { contenido: vehiculosPaginados, paginaActual, totalPaginas } = paginarResultados(ordenados, 0, 10);

  return {
    vehiculos: vehiculosPaginados,
    paginaActual,
    totalPaginas,
    fallaAdapters
  };
}
