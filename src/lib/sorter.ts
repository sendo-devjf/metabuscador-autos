export function ordenarVehiculos(
  vehiculos: Vehicle[],
  campo: keyof Vehicle,
  asc: boolean = true
): Vehicle[] {
  const copia = [...vehiculos];

  copia.sort((a, b) => {
    // Valor principal
    const valA = a[campo];
    const valB = b[campo];

    if (valA !== valB) {
      if (typeof valA === 'string' || typeof valB === 'string') {
        return asc
          ? String(valA).localeCompare(String(valB))
          : -String(valA).localeCompare(String(valB));
      }
      return asc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
    }

    // Desempate 1: año (descendente)
    if (a.year !== b.year) {
      return (b.year ?? 0) - (a.year ?? 0); // desc: mayor año primero
    }

    // Desempate 2: kilometraje (ascendente)
    if (a.mileage !== b.mileage) {
      return (a.mileage ?? 0) - (b.mileage ?? 0);
    }

    // Desempate 3: título (ascendente)
    if (a.title !== b.title) {
      return a.title.localeCompare(b.title);
    }

    // Desempate 4: ID (ascendente)
    return a.id.localeCompare(b.id);
  });

  return copia;
}
