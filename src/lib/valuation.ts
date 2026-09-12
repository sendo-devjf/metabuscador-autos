import { Vehicle } from './adapters/types';

export function calcularValorReferencia(vehiculos: Vehicle[], objetivo: Vehicle): number | null {
  // El objetivo debe tener year y mileage definidos para ser comparable
  if (objetivo.year === undefined || objetivo.mileage === undefined) {
    return null;
  }
  const conYearYMileage = vehiculos.filter(v => v.year !== undefined && v.mileage !== undefined);
  if (conYearYMileage.length < 3) return null;

  const { year: añoObj, mileage: kmObj } = objetivo;
  const años = conYearYMileage.map(v => v.year);
  const kms = conYearYMileage.map(v => v.mileage);
  const minAno = Math.min(...años);
  const maxAno = Math.max(...años);
  const minKm = Math.min(...kms);
  const maxKm = Math.max(...kms);

  const rangoAno = maxAno - minAno || 1; // evitar división por cero
  const rangoKm = maxKm - minKm || 1;

  const sum = conYearYMileage.reduce((acc, v) => {
    const deltaAno = Math.abs(v.year - añoObj);
    const deltaKm = Math.abs(v.mileage - kmObj);
    const distancia = Math.sqrt(
      Math.pow(deltaAno / rangoAno, 2) +
      Math.pow(deltaKm / rangoKm, 2)
    );
    const peso = 1 / (distancia + 1e-6); // evitar división por cero
    return acc + v.price * peso;
  }, 0);

  const sumPesos = conYearYMileage.reduce((acc, v) => {
    const deltaAno = Math.abs(v.year - añoObj);
    const deltaKm = Math.abs(v.mileage - kmObj);
    const distancia = Math.sqrt(
      Math.pow(deltaAno / rangoAno, 2) +
      Math.pow(deltaKm / rangoKm, 2)
    );
    return acc + 1 / (distancia + 1e-6);
  }, 0);

  return sum / sumPesos;
}

export function generarRecomendacion(precio: number, valorReferencia: number | null): 'excellent' | 'good' | 'overpriced' | 'none' {
  if (valorReferencia === null) return 'none';
  const ratio = precio / valorReferencia;
  if (ratio <= 0.85) return 'excellent';
  if (ratio <= 1.10) return 'good';
  return 'overpriced';
}
