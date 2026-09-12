import { Vehicle } from './adapters/types';

export function filterByPresupuesto(vehiculos: Vehicle[], presupuestoMaximo: number): Vehicle[] {
  if (presupuestoMaximo <= 0) return [];
  return vehiculos.filter(v => v.price <= presupuestoMaximo);
}

export function filterByTexto(vehiculos: Vehicle[], texto: string): Vehicle[] {
  const termino = texto.trim();
  if (termino === '') return vehiculos;
  const lowerTermino = termino.toLowerCase();
  return vehiculos.filter(v =>
    v.title.toLowerCase().includes(lowerTermino) ||
    v.model.toLowerCase().includes(lowerTermino)
  );
}

export function filterPorMarca(vehiculos: Vehicle[], marca: string): Vehicle[] {
  if (!marca || marca.trim() === '') return vehiculos;
  const lowerMarca = marca.trim().toLowerCase();
  return vehiculos.filter(v => v.brand?.toLowerCase().includes(lowerMarca) ?? false);
}

export function filterPorAno(vehiculos: Vehicle[], anoMinimo: number | undefined, anoActual: number): Vehicle[] {
  if (anoMinimo === undefined || isNaN(anoMinimo) || anoMinimo < 1900 || anoMinimo > anoActual) {
    return vehiculos; // no filtro o inválido: incluir todos (incluyendo sin año)
  }
  return vehiculos.filter(v => {
    if (v.year === undefined) return false; // excluir sin año cuando filtro está activo
    return v.year >= anoMinimo && v.year <= anoActual;
  });
}
