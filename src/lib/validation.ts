export function validarPresupuesto(presupuesto: number | string): { esValido: boolean; mensaje?: string } {
  const num = typeof presupuesto === 'string' ? Number(presupuesto) : presupuesto;
  if (isNaN(num) || num <= 0) {
    return { esValido: false, mensaje: "El presupuesto debe ser un número mayor que cero." };
  }
  return { esValido: true };
}

export function validarAnoMinimo(ano: number | string, anoActual: number): { esValido: boolean; mensaje?: string } {
  if (ano === undefined || ano === null) {
    return { esValido: true, mensaje: undefined }; // no especificado → válido (se ignora)
  }
  const num = typeof ano === 'string' ? Number(ano) : ano;
  if (isNaN(num) || num < 1900 || num > anoActual) {
    return { esValido: false, mensaje: `Ingrese un año válido entre 1900 y ${anoActual}.` };
  }
  return { esValido: true };
}

export function normalizarYValidarTexto(q: string): string {
  return q.trim();
}
