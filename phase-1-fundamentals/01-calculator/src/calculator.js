/**
 * Calculadora Básica - Módulo de operaciones matemáticas
 * 
 * Este archivo contiene TODA la lógica de cálculo.
 * Separar la lógica de la interfaz (input/output) es una BUENA PRÁCTICA
 * que permite testear, reutilizar y mantener el código fácilmente.
 */

// ============================================
// FUNCIONES PURAS: Same input -> Same output, sin side effects
// ============================================

/**
 * Suma dos números
 * @param {number} a - Primer número
 * @param {number} b - Segundo número
 * @returns {number} Resultado de la suma
 */
function sumar(a, b) {
  return a + b;
}

/**
 * Resta dos números
 * @param {number} a - Minuendo
 * @param {number} b - Sustraendo
 * @returns {number} Resultado de la resta
 */
function restar(a, b) {
  return a - b;
}

/**
 * Multiplica dos números
 * @param {number} a - Factor 1
 * @param {number} b - Factor 2
 * @returns {number} Resultado de la multiplicación
 */
function multiplicar(a, b) {
  return a * b;
}

/**
 * Divide dos números
 * @param {number} a - Dividendo
 * @param {number} b - Divisor
 * @returns {number|null} Resultado de la división o null si hay error
 */
function dividir(a, b) {
  // Validación: No se puede dividir por cero
  if (b === 0) {
    return null; // Retornamos null para indicar error
  }
  return a / b;
}

/**
 * Calcula el módulo (residuo de división)
 * @param {number} a - Dividendo
 * @param {number} b - Divisor
 * @returns {number|null} Residuo o null si hay error
 */
function modulo(a, b) {
  if (b === 0) {
    return null;
  }
  return a % b;
}

/**
 * Calcula la potencia
 * @param {number} base - Base
 * @param {number} exponente - Exponente
 * @returns {number} Resultado de base^exponente
 */
function potencia(base, exponente) {
  return Math.pow(base, exponente);
}

/**
 * Calcula la raíz cuadrada
 * @param {number} a - Número
 * @returns {number|null} Raíz cuadrada o null si es negativo
 */
function raizCuadrada(a) {
  if (a < 0) {
    return null; // No existe raíz real de números negativos
  }
  return Math.sqrt(a);
}

// ============================================
// FUNCIÓN PRINCIPAL: Orquesta las operaciones
// ============================================

/**
 * Ejecuta una operación matemática basada en el operador
 * @param {number} num1 - Primer número
 * @param {string} operador - Operador: +, -, *, /, %, ^, sqrt
 * @param {number} [num2] - Segundo número (opcional para sqrt)
 * @returns {object} Resultado: { success: boolean, value: number|null, error: string|null }
 */
function calcular(num1, operador, num2) {
  let resultado = null;
  let error = null;

  // Usamos switch para manejar múltiples casos (alternativa a if/else encadenados)
  switch (operador) {
    case '+':
      resultado = sumar(num1, num2);
      break;
    case '-':
      resultado = restar(num1, num2);
      break;
    case '*':
      resultado = multiplicar(num1, num2);
      break;
    case '/':
      resultado = dividir(num1, num2);
      if (resultado === null) {
        error = 'Error: No se puede dividir por cero';
      }
      break;
    case '%':
      resultado = modulo(num1, num2);
      if (resultado === null) {
        error = 'Error: No se puede calcular módulo por cero';
      }
      break;
    case '^':
      resultado = potencia(num1, num2);
      break;
    case 'sqrt':
      resultado = raizCuadrada(num1);
      if (resultado === null) {
        error = 'Error: No se puede calcular raíz cuadrada de número negativo';
      }
      break;
    default:
      error = `Error: Operador "${operador}" no reconocido. Use: +, -, *, /, %, ^, sqrt`;
  }

  return {
    success: error === null,
    value: resultado,
    error: error
  };
}

// Exportamos las funciones para que puedan ser importadas en otros archivos (tests, index.js)
module.exports = {
  sumar,
  restar,
  multiplicar,
  dividir,
  modulo,
  potencia,
  raizCuadrada,
  calcular
};