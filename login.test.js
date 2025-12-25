// login.test.js
const { login } = require('./login');

describe('Pruebas de login', () => {
  test('Login correcto con credenciales válidas', () => {
    expect(login('Yaison', '123456')).toBe(true);
  });

  test('Login falla con contraseña incorrecta', () => {
    expect(login('Yaison', '99999')).toBe(false);
  });

  test('Login falla con usuario incorrecto', () => {
    expect(login('user', '123456')).toBe(false);
  });

  test('Login falla con ambos incorrectos', () => {
    expect(login('user', '99999')).toBe(false);
  });
});