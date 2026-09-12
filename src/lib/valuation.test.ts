import { calcularValorReferencia, generarRecomendacion } from './valuation';
import { Vehicle } from './adapters/types';

describe('calcularValorReferencia', () => {
  it('debe devolver null si hay menos de 3 vehículos con year y mileage definidos', () => {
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
        mileage: undefined, // falta mileage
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
    const objetivo: Vehicle = {
      id: 'obj',
      title: 'Objetivo',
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
    };

    expect(calcularValorReferencia(vehiculos, objetivo)).toBeNull();
  });

  it('debe devolver null si el objetivo no tiene year o mileage definidos', () => {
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
        price: 110000, 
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
        price: 120000, 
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
    const objetivo: Vehicle = {
      id: 'obj',
      title: 'Objetivo',
      brand: 'Marca',
      model: 'Modelo',
      year: undefined, // objetivo sin year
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
    };

    expect(calcularValorReferencia(vehiculos, objetivo)).toBeNull();
  });

  it('debe devolver un número entre el min y max de precios cuando hay 3+ comparables', () => {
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
        price: 110000, 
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
        price: 120000, 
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
    const objetivo: Vehicle = {
      id: 'obj',
      title: 'Objetivo',
      brand: 'Marca',
      model: 'Modelo',
      year: 2021,
      mileage: 60000,
      price: 110000,
      imageUrl: '',
      link: '',
      platform: '',
      location: '',
      publicationDate: '',
      referencePrice: null,
      priceDiffPercentage: null,
      recommendation: 'none'
    };

    const resultado = calcularValorReferencia(vehiculos, objetivo);
    expect(resultado).not.toBeNull();
    expect(resultado).toBeGreaterThanOrEqual(100000);
    expect(resultado).toBeLessThanOrEqual(120000);
  });

  it('debe dar mayor peso a vehículos más cercanos en año y kilometraje', () => {
    // Creemos un caso donde sabemos que el vehículo más cercano debe influir más
    const vehiculos: Vehicle[] = [
      { 
        id: 'cercano', 
        title: 'Cercano', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2021, 
        mileage: 50000, 
        price: 100000, // precio bajo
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
        id: 'lejos1', 
        title: 'Lejos 1', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2020, 
        mileage: 40000, 
        price: 150000, // precio alto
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
        id: 'lejos2', 
        title: 'Lejos 2', 
        brand: 'Marca', 
        model: 'Modelo', 
        year: 2022, 
        mileage: 60000, 
        price: 150000, // precio alto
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
    const objetivo: Vehicle = {
      id: 'obj',
      title: 'Objetivo',
      brand: 'Marca',
      model: 'Modelo',
      year: 2021,
      mileage: 50000,
      price: 110000,
      imageUrl: '',
      link: '',
      platform: '',
      location: '',
      publicationDate: '',
      referencePrice: null,
      priceDiffPercentage: null,
      recommendation: 'none'
    };

    // El vehículo 'cercano' tiene el mismo año y mileage que el objetivo, así que distancia = 0, peso máximo
    // Los otros tienen distancia > 0
    // Por lo tanto, el valor de referencia debería estar muy cerca de 100000 (el precio del cercano)
    const resultado = calcularValorReferencia(vehiculos, objetivo);
    expect(resultado).not.toBeNull();
    // Como el cercano tiene peso mucho mayor, el resultado debería estar cerca de 100000
    // Digamos que debería estar entre 100000 y 110000 (el precio del objetivo)
    expect(resultado).toBeGreaterThan(100000);
    expect(resultado).toBeLessThanOrEqual(110000);
  });

  it('debe manejar correctamente el caso donde rangoAno o rangoKm es 0 (todos los años o km iguales)', () => {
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
        year: 2020, 
        mileage: 50000, 
        price: 200000, 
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
        year: 2020, 
        mileage: 50000, 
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
    const objetivo: Vehicle = {
      id: 'obj',
      title: 'Objetivo',
      brand: 'Marca',
      model: 'Modelo',
      year: 2020,
      mileage: 50000,
      price: 150000,
      imageUrl: '',
      link: '',
      platform: '',
      location: '',
      publicationDate: '',
      referencePrice: null,
      priceDiffPercentage: null,
      recommendation: 'none'
    };

    // Todos tienen el mismo año y mismo mileage, así que rangoAno = 0, rangoKm = 0
    // El código usa || 1 para evitar división por cero, así que rangoAno = 1, rangoKm = 1
    // Entonces la distancia será sqrt((0/1)^2 + (0/1)^2) = 0 para todos
    // El peso será 1/(0 + 1e-6) ≈ 1e6 para todos
    // El valor de referencia será el promedio ponderado de precios, que como todos tienen el mismo peso, es el promedio simple: (100000 + 200000 + 150000) / 3 = 150000
    const resultado = calcularValorReferencia(vehiculos, objetivo);
    expect(resultado).not.toBeNull();
    expect(resultado).toBeCloseTo(150000);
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
        mileage: 60000, 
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
    const objetivo: Vehicle = {
      id: 'obj',
      title: 'Objetivo',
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
    };
    const vehiculosOriginal = JSON.parse(JSON.stringify(vehiculos));
    const objetivoOriginal = JSON.parse(JSON.stringify(objetivo));

    calcularValorReferencia(vehiculos, objetivo);

    expect(vehiculos).toEqual(vehiculosOriginal);
    expect(objetivo).toEqual(objetivoOriginal);
  });
});

describe('generarRecomendacion', () => {
  it('debe devolver none si valorReferencia es null', () => {
    expect(generarRecomendacion(100000, null)).toBe('none');
  });

  it('debe devolver excellent si precio <= valorReferencia * 0.85 (incluyendo límite inferior)', () => {
    expect(generarRecomendacion(85, 100)).toBe('excellent'); // exactamente 85% -> excellent
    expect(generarRecomendacion(84, 100)).toBe('excellent'); // 84% < 85% -> excellent
    expect(generarRecomendacion(50, 100)).toBe('excellent'); // 50% < 85% -> excellent
  });

  it('debe devolver good si valorReferencia * 0.85 < precio <= valorReferencia * 1.10 (límite superior inclusivo)', () => {
    expect(generarRecomendacion(86, 100)).toBe('good'); // 86% > 85% y <= 110% -> good
    expect(generarRecomendacion(100, 100)).toBe('good'); // 100% -> good
    expect(generarRecomendacion(110, 100)).toBe('good'); // exactamente 110% -> good (límite superior inclusivo)
  });

  it('debe devolver overpriced si precio > valorReferencia * 1.10', () => {
    expect(generarRecomendacion(111, 100)).toBe('overpriced'); // 111% > 110% -> overpriced
    expect(generarRecomendacion(200, 100)).toBe('overpriced'); // 200% > 110% -> overpriced
  });

  it('no debe tener efectos de lado', () => {
    // Función pura, no hay estado
    const result1 = generarRecomendacion(100, 100);
    const result2 = generarRecomendacion(100, 100);
    expect(result1).toBe(result2);
  });
});