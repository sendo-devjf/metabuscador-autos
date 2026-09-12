import { filterByPresupuesto, filterByTexto, filterPorMarca, filterPorAno } from './filters';
import { Vehicle } from './adapters/types';

describe('filterPorAno', () => {
  const anoActual = 2026;

  describe('cuando el filtro de año está especificado y es válido', () => {
    const anoMinimo = 2020;

    it('debe excluir vehículos sin año (year === undefined)', () => {
      const vehiculos: Vehicle[] = [
        { 
          id: '1', 
          title: 'Auto 1', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: undefined, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        },
        { 
          id: '2', 
          title: 'Auto 2', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: 2019, 
          mileage: 60000, 
          price: 90000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        },
        { 
          id: '3', 
          title: 'Auto 3', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: 2021, 
          mileage: 40000, 
          price: 110000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        }
      ];

      const resultado = filterPorAno(vehiculos, anoMinimo, anoActual);

      // Solo debe incluir el auto con year 2021 (>= 2020 y <= 2026)
      expect(resultado.length).toBe(1);
      expect(resultado[0].id).toBe('3');
    });

    it('debe incluir vehículos con year >= anoMinimo y <= anoActual', () => {
      const vehiculos: Vehicle[] = [
        { 
          id: '1', 
          title: 'Auto 1', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: 2019, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        },
        { 
          id: '2', 
          title: 'Auto 2', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: 2020, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        },
        { 
          id: '3', 
          title: 'Auto 3', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: 2026, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        },
        { 
          id: '4', 
          title: 'Auto 4', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: 2027, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        }
      ];

      const resultado = filterPorAno(vehiculos, anoMinimo, anoActual);

      // Debe incluir los años 2020 y 2026 (2019 es < 2020, 2027 es > 2026)
      expect(resultado.length).toBe(2);
      expect(resultado.some(v => v.id === '2')).toBe(true);
      expect(resultado.some(v => v.id === '3')).toBe(true);
    });
  });

  describe('cuando el filtro de año no está especificado (undefined)', () => {
    it('debe incluir todos los vehículos, incluidos los sin año', () => {
      const vehiculos: Vehicle[] = [
        { 
          id: '1', 
          title: 'Auto 1', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: undefined, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        },
        { 
          id: '2', 
          title: 'Auto 2', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: 2020, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        }
      ];

      const resultado = filterPorAno(vehiculos, undefined, anoActual);

      expect(resultado.length).toBe(2);
      expect(resultado).toContainEqual(vehiculos[0]);
      expect(resultado).toContainEqual(vehiculos[1]);
    });
  });

  describe('cuando el filtro de año está especificado pero es inválido (<1900 o >anoActual)', () => {
    it('debe comportarse como si no estuviese especificado (incluir todos)', () => {
      const vehiculos: Vehicle[] = [
        { 
          id: '1', 
          title: 'Auto 1', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: undefined, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        },
        { 
          id: '2', 
          title: 'Auto 2', 
          brand: 'Marca', 
          model: 'Modelo', 
          year: 1899, 
          mileage: 50000, 
          price: 100000, 
          imageUrl: '', 
          link: '', 
          platform: '', 
          location: '', 
          publicationDate: '',
          referencePrice: null,
          priceDiffPercentage: null,
          recommendation: 'none'
        }
      ];

      // AnoMinimo < 1900
      let resultado = filterPorAno(vehiculos, 1899, anoActual);
      expect(resultado.length).toBe(2);

      // AnoMinimo > anoActual
      resultado = filterPorAno(vehiculos, 2027, anoActual);
      expect(resultado.length).toBe(2);
    });
  });

  it('no debe mutar el arreglo de entrada', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '2', 
        title: 'Auto 2', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2021, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];
    const vehiculosOriginal = JSON.parse(JSON.stringify(vehiculos));

    filterPorAno(vehiculos, 2020, anoActual);

    expect(vehiculos).toEqual(vehiculosOriginal);
  });
});

describe('filterByPresupuesto', () => {
  it('debe devolver vacío si el presupuesto máximo es <= 0', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];

    expect(filterByPresupuesto(vehiculos, 0)).toHaveLength(0);
    expect(filterByPresupuesto(vehiculos, -1)).toHaveLength(0);
  });

  it('debe filtrar correctamente por price <= presupuesto cuando es válido', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '2', 
        title: 'Auto 2', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2021, 
        mileage: 60000, 
        price: 150000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '3', 
        title: 'Auto 3', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2022, 
        mileage: 70000, 
        price: 80000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];

    const resultado = filterByPresupuesto(vehiculos, 120000);

    expect(resultado.length).toBe(2);
    expect(resultado.some(v => v.id === '1')).toBe(true); // 100000 <= 120000
    expect(resultado.some(v => v.id === '3')).toBe(true); // 80000 <= 120000
    expect(resultado.every(v => v.price <= 120000)).toBe(true);
  });

  it('no debe mutar el arreglo de entrada', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];
    const vehiculosOriginal = JSON.parse(JSON.stringify(vehiculos));

    filterByPresupuesto(vehiculos, 50000);

    expect(vehiculos).toEqual(vehiculosOriginal);
  });
});

describe('filterByTexto', () => {
  it('debe devolver todos los resultados si el texto está vacío o solo tiene espacios', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '2', 
        title: 'Auto 2', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2021, 
        mileage: 60000, 
        price: 150000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];

    expect(filterByTexto(vehiculos, '')).toHaveLength(2);
    expect(filterByTexto(vehiculos, '   ')).toHaveLength(2);
    expect(filterByTexto(vehiculos, '\t\n')).toHaveLength(2);
  });

  it('debe filtrar por coincidencia insensible a mayúsculas/minúsculas en title y model cuando el texto no está vacío', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Toyota Corolla', 
        brand: 'Toyota', 
        model: 'Corolla', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '2', 
        title: 'Honda Civic', 
        brand: 'Honda', 
        model: 'Civic', 
        year: 2021, 
        mileage: 60000, 
        price: 150000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '3', 
        title: 'Toyota Hilux', 
        brand: 'Toyota', 
        model: 'Hilux', 
        year: 2022, 
        mileage: 70000, 
        price: 180000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];

    // Buscar "ta" (debería coincidir con ambos Toyotas)
    let resultado = filterByTexto(vehiculos, 'ta');
    expect(resultado.length).toBe(2);
    expect(resultado.some(v => v.id === '1')).toBe(true);
    expect(resultado.some(v => v.id === '3')).toBe(true);

    // Buscar "CIVIC" (mayúsculas, debería coincidir con Honda Civic)
    resultado = filterByTexto(vehiculos, 'CIVIC');
    expect(resultado.length).toBe(1);
    expect(resultado[0].id).toBe('2');

    // Buscar "xo" (no debería coincidir con nada)
    resultado = filterByTexto(vehiculos, 'xo');
    expect(resultado.length).toBe(0);
  });

  it('no debe mutar el arreglo de entrada', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];
    const vehiculosOriginal = JSON.parse(JSON.stringify(vehiculos));

    filterByTexto(vehiculos, 'auto');

    expect(vehiculos).toEqual(vehiculosOriginal);
  });
});

describe('filterPorMarca', () => {
  it('debe devolver todos los resultados si la marca está vacía o no se especifica', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '2', 
        title: 'Auto 2', 
        brand: 'OtraMarca', 
        model: 'OtroModelo', 
        year: 2021, 
        mileage: 60000, 
        price: 150000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];

    expect(filterPorMarca(vehiculos, '')).toHaveLength(2);
    expect(filterPorMarca(vehiculos, '   ')).toHaveLength(2);
    expect(filterPorMarca(vehiculos, null as unknown as string)).toHaveLength(2); // Simular no especificado
    expect(filterPorMarca(vehiculos, undefined as unknown as string)).toHaveLength(2); // Simular no especificado
  });

  it('debe filtrar por coincidencia insensible a mayúsculas/minúsculas en brand cuando se especifica', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Toyota', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '2', 
        title: 'Auto 2', 
        brand: 'honda', 
        model: 'Modelo', 
        year: 2021, 
        mileage: 60000, 
        price: 150000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      },
      { 
        id: '3', 
        title: 'Auto 3', 
        brand: 'TOYOTA TRUCKS', 
        model: 'Modelo', 
        year: 2022, 
        mileage: 70000, 
        price: 180000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];

    // Buscar "toyota" (debería coincidir con el 1 y el 3)
    let resultado = filterPorMarca(vehiculos, 'toyota');
    expect(resultado.length).toBe(2);
    expect(resultado.some(v => v.id === '1')).toBe(true);
    expect(resultado.some(v => v.id === '3')).toBe(true);

    // Buscar "HONDA" (debería coincidir con el 2)
    resultado = filterPorMarca(vehiculos, 'HONDA');
    expect(resultado.length).toBe(1);
    expect(resultado[0].id).toBe('2');

    // Buscar "ford" (no debería coincidir con nada)
    resultado = filterPorMarca(vehiculos, 'ford');
    expect(resultado.length).toBe(0);
  });

  it('no debe mutar el arreglo de entrada', () => {
    const vehiculos: Vehicle[] = [
      { 
        id: '1', 
        title: 'Auto 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 50000, 
        price: 100000, 
        imageUrl: '', 
        link: '', 
        platform: '', 
        location: '', 
        publicationDate: '',
        referencePrice: null,
        priceDiffPercentage: null,
        recommendation: 'none'
      }
    ];
    const vehiculosOriginal = JSON.parse(JSON.stringify(vehiculos));

    filterPorMarca(vehiculos, 'marca');

    expect(vehiculos).toEqual(vehiculosOriginal);
  });
});