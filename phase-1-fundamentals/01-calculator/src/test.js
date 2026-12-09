/**
 * Tests Básicos para la Calculadora
 * 
 * Los tests verifican que nuestras funciones funcionan correctamente.
 * En el mundo real se usan frameworks como Jest, Vitest, Mocha.
 * Aquí usamos Node.js puro para entender los FUNDAMENTOS.
 */

// Importamos las funciones a testear
const {
  sumar,
  restar,
  multiplicar,
  dividir,
  modulo,
  potencia,
  raizCuadrada,
  calcular
} = require('./calculator');

// ============================================
// UTILIDADES DE TESTING SIMPLES
// ============================================

let testsPasados = 0;
let testsFallados = 0;

/**
 * Comparación profunda simple para objetos/arrays
 * @param {any} a - Primer valor
 * @param {any} b - Segundo valor
 * @returns {boolean} true si son "iguales en valor"
 */
function deepEqual(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (typeof a !== 'object' || typeof b !== 'object') return false;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((val, i) => deepEqual(val, b[i]));
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every(key => deepEqual(a[key], b[key]));
}

/**
 * Función helper para afirmar que una condición es verdadera
 * @param {boolean} condicion - Debe ser true para pasar
 * @param {string} mensaje - Descripción del test
 */
function assert(condicion, mensaje) {
  if (condicion) {
    console.log(`  ✅ PASS: ${mensaje}`);
    testsPasados++;
  } else {
    console.log(`  ❌ FAIL: ${mensaje}`);
    testsFallados++;
  }
}

/**
 * Función helper para afirmar igualdad (usa deepEqual para objetos)
 * @param {any} actual - Valor real
 * @param {any} esperado - Valor esperado
 * @param {string} mensaje - Descripción
 */
function assertEqual(actual, esperado, mensaje) {
  const paso = deepEqual(actual, esperado);
  if (!paso) {
    console.log(`    Esperado: ${JSON.stringify(esperado)}`);
    console.log(`    Recibido: ${JSON.stringify(actual)}`);
  }
  assert(paso, mensaje);
}

/**
 * Ejecuta una suite de tests
 * @param {string} nombre - Nombre de la suite
 * @param {Function} fn - Función con los tests
 */
function describe(nombre, fn) {
  console.log(`\n📦 Suite: ${nombre}`);
  fn();
  console.log(`   → ${testsPasados} passed, ${testsFallados} failed\n`);
}

// ============================================
// TESTS DE FUNCIONES PURAS (Operaciones básicas)
// ============================================

describe('Operaciones Básicas', () => {
  assertEqual(sumar(2, 3), 5, 'sumar(2, 3) === 5');
  assertEqual(sumar(-1, 1), 0, 'sumar(-1, 1) === 0');
  assertEqual(sumar(0, 0), 0, 'sumar(0, 0) === 0');
  assertEqual(sumar(1.5, 2.5), 4, 'sumar(1.5, 2.5) === 4');

  assertEqual(restar(10, 4), 6, 'restar(10, 4) === 6');
  assertEqual(restar(5, 10), -5, 'restar(5, 10) === -5');
  assertEqual(restar(0, 0), 0, 'restar(0, 0) === 0');

  assertEqual(multiplicar(3, 4), 12, 'multiplicar(3, 4) === 12');
  assertEqual(multiplicar(-2, 3), -6, 'multiplicar(-2, 3) === -6');
  assertEqual(multiplicar(0, 100), 0, 'multiplicar(0, 100) === 0');
  assertEqual(multiplicar(2.5, 2), 5, 'multiplicar(2.5, 2) === 5');

  assertEqual(dividir(10, 2), 5, 'dividir(10, 2) === 5');
  assertEqual(dividir(7, 2), 3.5, 'dividir(7, 2) === 3.5');
  assertEqual(dividir(10, 0), null, 'dividir(10, 0) === null (error por cero)');
  assertEqual(dividir(-6, 2), -3, 'dividir(-6, 2) === -3');

  assertEqual(modulo(10, 3), 1, 'modulo(10, 3) === 1');
  assertEqual(modulo(15, 5), 0, 'modulo(15, 5) === 0');
  assertEqual(modulo(10, 0), null, 'modulo(10, 0) === null (error por cero)');

  assertEqual(potencia(2, 3), 8, 'potencia(2, 3) === 8');
  assertEqual(potencia(5, 0), 1, 'potencia(5, 0) === 1');
  assertEqual(potencia(2, 0.5), Math.sqrt(2), 'potencia(2, 0.5) === sqrt(2)');

  assertEqual(raizCuadrada(16), 4, 'raizCuadrada(16) === 4');
  assertEqual(raizCuadrada(2), Math.sqrt(2), 'raizCuadrada(2) === Math.sqrt(2)');
  assertEqual(raizCuadrada(0), 0, 'raizCuadrada(0) === 0');
  assertEqual(raizCuadrada(-4), null, 'raizCuadrada(-4) === null (error negativo)');
});

// ============================================
// TESTS DE LA FUNCIÓN PRINCIPAL calcular()
// ============================================

describe('Función calcular() - Integración', () => {
  // Tests de operaciones válidas
  assertEqual(calcular(10, '+', 5), { success: true, value: 15, error: null }, 'calcular(10, "+", 5)');
  assertEqual(calcular(10, '-', 5), { success: true, value: 5, error: null }, 'calcular(10, "-", 5)');
  assertEqual(calcular(10, '*', 5), { success: true, value: 50, error: null }, 'calcular(10, "*", 5)');
  assertEqual(calcular(10, '/', 5), { success: true, value: 2, error: null }, 'calcular(10, "/", 5)');
  assertEqual(calcular(10, '%', 3), { success: true, value: 1, error: null }, 'calcular(10, "%", 3)');
  assertEqual(calcular(2, '^', 3), { success: true, value: 8, error: null }, 'calcular(2, "^", 3)');
  assertEqual(calcular(16, 'sqrt'), { success: true, value: 4, error: null }, 'calcular(16, "sqrt")');

  // Tests de errores
  const divCero = calcular(10, '/', 0);
  assert(divCero.success === false, 'División por cero retorna success: false');
  assert(divCero.error !== null, 'División por cero tiene mensaje de error');

  const sqrtNeg = calcular(-4, 'sqrt');
  assert(sqrtNeg.success === false, 'Raíz de negativo retorna success: false');
  assert(sqrtNeg.error !== null, 'Raíz de negativo tiene mensaje de error');

  const opInvalido = calcular(10, '&', 5);
  assert(opInvalido.success === false, 'Operador inválido retorna success: false');
  assert(opInvalido.error.includes('no reconocido'), 'Error menciona operador no reconocido');
});

// ============================================
// RESUMEN FINAL
// ============================================

console.log('═══════════════════════════════════');
console.log(`   TOTAL: ${testsPasados} passed, ${testsFallados} failed`);
console.log('═══════════════════════════════════');

if (testsFallados > 0) {
  console.log('\n❌ Algunos tests fallaron. Revisa la lógica.\n');
  process.exit(1); // Exit code 1 = fallo (útil para CI/CD)
} else {
  console.log('\n✅ ¡Todos los tests pasaron!\n');
  process.exit(0); // Exit code 0 = éxito
}