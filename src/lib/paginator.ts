export function paginarResultados(
  vehiculos: Vehicle[],
  pagina: number,
  tamanoPagina: number = 10
): { contenido: Vehicle[]; paginaActual: number; totalPaginas: number } {
  if (tamanoPagina <= 0) tamanoPagina = 10;
  const total = vehiculos.length;
  const totalPaginas = Math.max(1, Math.ceil(total / tamanoPagina));
  const paginaActual = Math.max(0, Math.min(pagina, totalPaginas - 1));
  const inicio = paginaActual * tamanoPagina;
  const fin = inicio + tamanoPagina;
  const contenido = vehiculos.slice(inicio, fin);

  return { contenido, paginaActual, totalPaginas };
}
