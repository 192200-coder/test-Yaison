// operaciones.js

/**
 * Verifica si un número es primo
 * @param {number} num - Número a evaluar
 * @returns {boolean} true si es primo, false si no
 */
function esPrimo(num) {
  if (num <= 1) return false; // 0 y 1 no son primos
  if (num === 2) return true; // 2 es primo
  if (num % 2 === 0) return false; // múltiplos de 2 no son primos

  // Verificamos divisores hasta la raíz cuadrada
  const limite = Math.sqrt(num);
  for (let i = 3; i <= limite; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

module.exports = { esPrimo };
