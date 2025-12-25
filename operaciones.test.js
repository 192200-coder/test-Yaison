// operaciones.test.js
const { esPrimo } = require('./operaciones');

describe('Prueba de números primos', () => {
  test('2 es primo', () => {
    expect(esPrimo(2)).toBe(true);
  });

  test('3 es primo', () => {
    expect(esPrimo(3)).toBe(true);
  });

  test('4 no es primo', () => {
    expect(esPrimo(4)).toBe(false);
  });

  test('17 es primo', () => {
    expect(esPrimo(17)).toBe(true);
  });

  test('20 no es primo', () => {
    expect(esPrimo(20)).toBe(false);
  });

  test('0 y 1 no son primos', () => {
    expect(esPrimo(0)).toBe(false);
    expect(esPrimo(1)).toBe(false);
  });
});