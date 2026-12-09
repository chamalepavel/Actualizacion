/**
 * Calculadora CLI - Punto de entrada principal
 * 
 * Este archivo maneja la INTERFAZ DE USUARIO (input/output)
 * La LÓGICA DE CÁLCULO está en calculator.js (separación de responsabilidades)
 */

// Importamos el módulo readline para leer input del usuario en consola
const readline = require('readline');
// Importamos nuestras funciones de cálculo
const { calcular } = require('./calculator');

// ============================================
// CONFIGURACIÓN DE LA INTERFAZ DE CONSOLA
// ============================================

/**
 * Crea una interfaz para leer/escribir en la consola
 * process.stdin = entrada estándar (teclado)
 * process.stdout = salida estándar (pantalla)
 */
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// ============================================
// FUNCIONES DE UTILIDAD PARA LA UI
// ============================================

/**
 * Muestra el menú de opciones
 */
function mostrarMenu() {
  console.log('\n╔══════════════════════════════════════╗');
  console.log('║       CALCULADORA CLI v1.0         ║');
  console.log('╠══════════════════════════════════════╣');
  console.log('║  Operaciones disponibles:          ║');
  console.log('║  +  : Suma                         ║');
  console.log('║  -  : Resta                        ║');
  console.log('║  *  : Multiplicación               ║');
  console.log('║  /  : División                     ║');
  console.log('║  %  : Módulo (residuo)             ║');
  console.log('║  ^  : Potencia (base ^ exponente)  ║');
  console.log('║  sqrt: Raíz cuadrada               ║');
  console.log('║                                    ║');
  console.log('║  Escribe "salir" para terminar     ║');
  console.log('╚══════════════════════════════════════╝\n');
}

/**
 * Pregunta al usuario y retorna una Promise que se resuelve con la respuesta
 * Usamos Promises para manejar la asincronía de readline de forma limpia
 * @param {string} pregunta - Texto a mostrar al usuario
 * @returns {Promise<string>} Respuesta del usuario
 */
function preguntar(pregunta) {
  return new Promise((resolve) => {
    rl.question(pregunta, (respuesta) => {
      resolve(respuesta.trim());
    });
  });
}

/**
 * Valida y convierte una entrada a número
 * @param {string} entrada - String del usuario
 * @returns {number|null} Número válido o null si es inválido
 */
function parsearNumero(entrada) {
  const numero = Number(entrada);
  // Number() convierte strings a números, NaN si no es válido
  // isNaN() verifica si el resultado NO es un número
  if (isNaN(numero)) {
    return null;
  }
  return numero;
}

// ============================================
// BUCLE PRINCIPAL DE LA APLICACIÓN
// ============================================

/**
 * Función asíncrona principal que ejecuta el bucle de la calculadora
 * async/await nos permite escribir código asíncrono de forma síncrona/legible
 */
async function main() {
  // Variable de control del bucle (scope de función)
  let continuar = true;

  // Mostramos menú inicial
  mostrarMenu();

  // BUCLE WHILE: Se ejecuta mientras 'continuar' sea true
  // Equivalente a: "Mientras el usuario no quiera salir, sigue preguntando"
  while (continuar) {
    try {
      // 1. PEDIMOS EL OPERADOR
      const operador = await preguntar('Ingrese operador (+, -, *, /, %, ^, sqrt): ');

      // Validación: Usuario quiere salir
      if (operador.toLowerCase() === 'salir' || operador.toLowerCase() === 'exit') {
        console.log('\n👋 ¡Gracias por usar la calculadora! Hasta luego.\n');
        continuar = false; // Cambiamos la condición para salir del while
        break; // Rompemos el bucle inmediatamente
      }

      // Validación: Operador válido
      const operadoresValidos = ['+', '-', '*', '/', '%', '^', 'sqrt'];
      if (!operadoresValidos.includes(operador)) {
        console.log('❌ Operador no válido. Intente de nuevo.\n');
        continue; // Saltamos a la siguiente iteración del while
      }

      // 2. PEDIMOS EL PRIMER NÚMERO
      const entrada1 = await preguntar('Ingrese el primer número: ');
      const num1 = parsearNumero(entrada1);

      if (num1 === null) {
        console.log('❌ Entrada inválida. Debe ser un número.\n');
        continue;
      }

      // 3. PEDIMOS EL SEGUNDO NÚMERO (excepto para sqrt)
      let num2 = null;
      if (operador !== 'sqrt') {
        const entrada2 = await preguntar('Ingrese el segundo número: ');
        num2 = parsearNumero(entrada2);

        if (num2 === null) {
          console.log('❌ Entrada inválida. Debe ser un número.\n');
          continue;
        }
      }

      // 4. EJECUTAMOS EL CÁLCULO (delegamos a calculator.js)
      const resultado = calcular(num1, operador, num2);

      // 5. MOSTRAMOS EL RESULTADO
      if (resultado.success) {
        // Formateamos la salida según la operación
        if (operador === 'sqrt') {
          console.log(`\n✅ Resultado: √${num1} = ${resultado.value}\n`);
        } else {
          console.log(`\n✅ Resultado: ${num1} ${operador} ${num2} = ${resultado.value}\n`);
        }
      } else {
        console.log(`\n❌ ${resultado.error}\n`);
      }

    } catch (error) {
      // Manejo de errores inesperados (try/catch)
      console.error('❌ Error inesperado:', error.message);
      console.log('Intente de nuevo.\n');
    }
  }

  // Cerramos la interfaz de readline al terminar
  rl.close();
}

// ============================================
// PUNTO DE ENTRADA: Ejecutamos main()
// ============================================

// Verificamos si el archivo se ejecuta directamente (no importado como módulo)
// Esto permite importar este archivo en tests sin ejecutar la UI
if (require.main === module) {
  main().catch((error) => {
    console.error('Error fatal:', error);
    process.exit(1); // Código de salida 1 = error
  });
}

// Exportamos main para poder testearla si es necesario
module.exports = { main, parsearNumero };