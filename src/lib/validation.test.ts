import { validarPresupuesto, validarAnoMinimo, normalizarYValidarTexto } from './validation';

describe('validarPresupuesto', () => {
  it('debe rechazar valores <= 0', () => {
    expect(validarPresupuesto(0)).toEqual({ esValido: false, mensaje: 'El presupuesto debe ser un número mayor que cero.' });
    expect(validarPresupuesto(-1)).toEqual({ esValido: false, mensaje: 'El presupuesto debe ser un número mayor que cero.' });
    expect(validarPresupuesto(-100)).toEqual({ esValido: false, mensaje: 'El presupuesto debe ser un número mayor que cero.' });
  });

  it('debe rechazar valores que no sean números', () => {
    expect(validarPresupuesto('abc')).toEqual({ esValido: false, mensaje: 'El presupuesto debe ser un número mayor que cero.' });
    expect(validarPresupuesto('')).toEqual({ esValido: false, mensaje: 'El presupuesto debe ser un número mayor que cero.' });
    expect(validarPresupuesto(null as unknown as string)).toEqual({ esValido: false, mensaje: 'El presupuesto debe ser un número mayor que cero.' });
    expect(validarPresupuesto(undefined as unknown as string)).toEqual({ esValido: false, mensaje: 'El presupuesto debe ser un número mayor que cero.' });
  });

  it('debe aceptar valores válidos > 0', () => {
    expect(validarPresupuesto(1)).toEqual({ esValido: true });
    expect(validarPresupuesto(1000)).toEqual({ esValido: true });
    expect(validarPresupuesto(1000000)).toEqual({ esValido: true });
    expect(validarPresupuesto('1000')).toEqual({ esValido: true });
    expect(validarPresupuesto('  1000  ')).toEqual({ esValido: true });
  });

  it('no debe tener efectos de lado', () => {
    const val = validarPresupuesto(1000);
    expect(val.esValido).toBe(true);
    const val2 = validarPresupuesto(1000);
    expect(val2).toEqual(val);
  });
});

describe('validarAnoMinimo', () => {
  const anoActual = 2026;

  it('debe aceptar cuando no se especifica (undefined o null)', () => {
    expect(validarAnoMinimo(undefined, anoActual)).toEqual({ esValido: true, mensaje: undefined });
    expect(validarAnoMinimo(null, anoActual)).toEqual({ esValido: true, mensaje: undefined });
  });

  it('debe rechazar valores que no sean números (cadenas no convertibles)', () => {
    expect(validarAnoMinimo('abc', anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' });
    expect(validarAnoMinimo('', anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' }); // "" -> 0
    expect(validarAnoMinimo('   ', anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' }); // espacios -> 0
    expect(validarAnoMinimo('xyz', anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' });
  });

  it('debe rechazar valores < 1900', () => {
    expect(validarAnoMinimo(1899, anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' });
    expect(validarAnoMinimo(0, anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' });
    expect(validarAnoMinimo(-1000, anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' });
  });

  it('debe rechazar valores > anoActual', () => {
    expect(validarAnoMinimo(2027, anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' });
    expect(validarAnoMinimo(3000, anoActual)).toEqual({ esValido: false, mensaje: 'Ingrese un año válido entre 1900 y 2026.' });
  });

  it('debe aceptar valores en el rango [1900, anoActual]', () => {
    expect(validarAnoMinimo(1900, anoActual)).toEqual({ esValido: true });
    expect(validarAnoMinimo(2000, anoActual)).toEqual({ esValido: true });
    expect(validarAnoMinimo(2026, anoActual)).toEqual({ esValido: true });
    expect(validarAnoMinimo('2000', anoActual)).toEqual({ esValido: true });
    expect(validarAnoMinimo('  2000  ', anoActual)).toEqual({ esValido: true });
  });

  it('debe tener el mensaje de error correcto con el año actual', () => {
    const result = validarAnoMinimo(1899, anoActual);
    expect(result.esValido).toBe(false);
    expect(result.mensaje).toBe('Ingrese un año válido entre 1900 y 2026.');
  });

  it('no debe tener efectos de lado', () => {
    const val = validarAnoMinimo(2000, anoActual);
    expect(val.esValido).toBe(true);
    const val2 = validarAnoMinimo(2000, anoActual);
    expect(val2).toEqual(val);
  });
});

describe('normalizarYValidarTexto', () => {
  it('debe devolver cadena vacía para entrada vacía o solo espacios', () => {
    expect(normalizarYValidarTexto('')).toBe('');
    expect(normalizarYValidarTexto('   ')).toBe('');
    expect(normalizarYValidarTexto('\t\n\r')).toBe('');
  });

  it('debe devolver la cadena trimada para entrada válida', () => {
    expect(normalizarYValidarTexto('  honda  ')).toBe('honda');
    expect(normalizarYValidarTexto('  Toyota Corolla  ')).toBe('Toyota Corolla');
    expect(normalizarYValidarTexto('bmw')).toBe('bmw');
  });

  it('no debe tener efectos de lado', () => {
    const input = '  honda  ';
    const result = normalizarYValidarTexto(input);
    expect(result).toBe('honda');
    // El input no debería cambiar (los strings son inmutables en JS, pero verificamos por si acaso)
    expect(input).toBe('  honda  ');
  });
});