# 🧮 Proyecto 1: Calculadora CLI

> **Fase 1 - Fundamentos de Programación** | **Duración estimada:** 2-3 horas

---

## 🎯 Objetivos de Aprendizaje

Al completar este proyecto, entenderás y podrás explicar:

- [ ] **Variables y tipos de datos** (number, string, boolean, null, undefined)
- [ ] **Funciones** (parámetros, retorno, scope, funciones puras)
- [ ] **Condicionales** (if/else, switch, operador ternario)
- [ ] **Bucles** (while, break, continue)
- [ ] **Manejo de errores** (try/catch, validación de entrada)
- [ ] **Módulos** (require, module.exports, separación de responsabilidades)
- [ ] **Async/Await y Promises** (readline basado en callbacks → Promises)
- [ ] **Testing básico** (assertions, suites, exit codes)
- [ ] **Debugging** (console.log, debugger, stack traces)

---

## 📁 Estructura del Proyecto

```
01-calculator/
├── package.json          # Configuración del proyecto y scripts
├── src/
│   ├── calculator.js     # LÓGICA PURA: Funciones matemáticas (testeable, reutilizable)
│   ├── index.js          # UI: Manejo de input/output, bucle principal
│   └── test.js           # TESTS: Verifican que la lógica funciona
└── README.md             # Este archivo
```

### 🔑 Concepto Clave: Separación de Responsabilidades

| Archivo | Responsabilidad | Por qué separados |
|---------|-----------------|-------------------|
| `calculator.js` | **Lógica de negocio** (matemáticas) | Puro, testeable, reutilizable en web/mobile/desktop |
| `index.js` | **Interfaz de usuario** (CLI) | Específico de consola, maneja I/O, UX |
| `test.js` | **Verificación** | Automatiza la validación, previene regresiones |

---

## 🚀 Cómo Ejecutar

```bash
# 1. Navegar al proyecto
cd phase-1-fundamentals/01-calculator

# 2. Ejecutar la calculadora (modo interactivo)
npm start
# o directamente: node src/index.js

# 3. Ejecutar tests
npm test
# o directamente: node src/test.js
```

### Ejemplo de uso:
```
╔══════════════════════════════════════╗
║       CALCULADORA CLI v1.0         ║
╠══════════════════════════════════════╣
║  Operaciones disponibles:          ║
║  +  : Suma                         ║
║  -  : Resta                        ║
║  *  : Multiplicación               ║
║  /  : División                     ║
║  %  : Módulo (residuo)             ║
║  ^  : Potencia (base ^ exponente)  ║
║  sqrt: Raíz cuadrada               ║
║                                    ║
║  Escribe "salir" para terminar     ║
╚══════════════════════════════════════╝

Ingrese operador (+, -, *, /, %, ^, sqrt): +
Ingrese el primer número: 10
Ingrese el segundo número: 5

✅ Resultado: 10 + 5 = 15
```
---

## 🧠 Conceptos Explicados (Para tu aprendizaje)

### 1. Funciones Puras vs Impuras

```javascript
// ✅ PURA: Mismos inputs → Mismo output, sin side effects
function sumar(a, b) {
  return a + b;
}

// ❌ IMPURA: Depende de/modifica estado externo
let total = 0;
function sumarImpuro(a) {
  total += a; // Side effect: modifica variable externa
  return total;
}
```

**Por qué importa:** Las funciones puras son fáciles de testear, depurar y razonar sobre ellas.

### 2. Validación Temprana (Guard Clauses)

```javascript
function dividir(a, b) {
  // Guard clause: retornamos temprano si hay error
  if (b === 0) return null;
  
  // Resto de la lógica (happy path)
  return a / b;
}
```

### 3. Switch vs If/Else Encadenados

```javascript
// ✅ Switch: Limpio para múltiples casos de un mismo valor
switch (operador) {
  case '+': return sumar(a, b);
  case '-': return restar(a, b);
  // ...
}

// ❌ If/else: Verboso, propenso a errores
if (operador === '+') return sumar(a, b);
else if (operador === '-') return restar(a, b);
// ...
```

### 4. Promisificación de Callbacks (readline)

```javascript
// readline usa callbacks (estilo antiguo)
rl.question('Pregunta: ', (respuesta) => {
  // Callback hell si anidamos varios
});

// ✅ Lo envolvemos en Promise para usar async/await
function preguntar(pregunta) {
  return new Promise((resolve) => {
    rl.question(pregunta, (respuesta) => resolve(respuesta.trim()));
  });
}

// Uso limpio:
const respuesta = await preguntar('¿Nombre? ');
```

### 5. Testing: Assertions Básicas

```javascript
// En lugar de solo console.log, usamos assertions que FALLAN el proceso
function assert(condicion, mensaje) {
  if (!condicion) {
    console.error(`FAIL: ${mensaje}`);
    process.exit(1); // Código de salida != 0 indica fallo
  }
}

assert(sumar(2, 3) === 5, '2 + 3 = 5');
```

---

## 🎯 Ejercicios de Extensión (Para practicar solo)

> Intenta implementarlos **antes** de ver la solución. Usa `console.log` y `debugger` libremente.

### Nivel 1: Fácil
1. **Historial:** Guarda las últimas 10 operaciones en un array y muestra con comando `hist`
2. **Memoria:** Agrega comandos `M+` (guardar), `MR` (recuperar), `MC` (limpiar)
3. **Formato:** Redondea resultados a 2 decimales (ej: `3.14159` → `3.14`)

### Nivel 2: Intermedio
4. **Modo Científico:** Agrega `sin`, `cos`, `tan`, `log`, `ln` (usar `Math.*`)
5. **Expresiones:** Permite ingresar `2 + 3 * 4` y evalúa con precedencia correcta (pista: `Function` constructor o Shunting Yard)
6. **Tests Automatizados:** Agrega tests para los nuevos comandos

### Nivel 3: Avanzado
7. **REPL Interactivo:** Que no salga tras cada operación, use flechas arriba/abajo para historial (pista: `readline` tiene `history`)
8. **Configuración:** Lee operaciones personalizadas desde un archivo JSON
9. **Plugin System:** Permite cargar operaciones desde archivos externos dinámicamente

---

## 📝 Checklist de Entrega (Auto-evaluación)

Antes de pasar al siguiente proyecto, verifica que puedes:

- [ ] Explicar qué hace **cada línea** de `calculator.js` e `index.js`
- [ ] Modificar la calculadora para agregar una operación nueva (ej: `%` por ciento real)
- [ ] Escribir un test que falle, ver el error, arreglar el código, ver que pasa
- [ ] Usar `debugger` en VS Code para pausar en una línea y inspeccionar variables
- [ ] Explicar la diferencia entre `==` y `===` en JavaScript
- [ ] Explicar por qué separamos `calculator.js` de `index.js`

---

## 🔗 Recursos de Apoyo

| Tema | Enlace |
|------|--------|
| Funciones en JS | [javascript.info/function-basics](https://javascript.info/function-basics) |
| Switch Statement | [javascript.info/switch](https://javascript.info/switch) |
| While/For Loops | [javascript.info/while-for](https://javascript.info/while-for) |
| Try/Catch | [javascript.info/try-catch](https://javascript.info/try-catch) |
| Modules (CommonJS) | [nodejs.org/api/modules](https://nodejs.org/api/modules.html) |
| Readline | [nodejs.org/api/readline](https://nodejs.org/api/readline.html) |
| Promises | [javascript.info/promise-basics](https://javascript.info/promise-basics) |

---

## 💡 Próximo Proyecto

**Proyecto 2: Juego "Adivina el Número"**
- Bucles `while` con condición de salida
- Generación de números aleatorios (`Math.random()`)
- Validación de entrada del usuario
- Contador de intentos
- Lógica de "muy alto / muy bajo"

¿Listo para continuar? 🚀