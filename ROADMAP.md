# 🗺️ Roadmap: De Cero a Desarrollador Web Fullstack (React + Node.js)

> **Objetivo:** Aprender lógica de programación y estar listo para un trabajo junior como Software Developer
> **Duración estimada:** 4-6 meses (15-20 hrs/semana)
> **Enfoque:** Aprender HACIENDO proyectos reales, no solo tutoriales

---

## 📋 FASE 1: Fundamentos de Programación (3-4 semanas)
**Objetivo:** Entender cómo "piensa" una computadora y escribir lógica básica

### Conceptos Clave
- [ ] Variables, tipos de datos, operadores
- [ ] Condicionales (if/else, switch)
- [ ] Bucles (for, while, forEach)
- [ ] Funciones (parámetros, retorno, scope)
- [ ] Estructuras de datos: Arrays, Objetos/Mapas
- [ ] Manipulación de strings y números
- [ ] Debugging básico (console.log, debugger)

### 🛠️ Proyectos Prácticos (orden obligatorio)

| Proyecto | Qué Aprendes | Archivo |
|----------|--------------|---------|
| **1. Calculadora CLI** | Funciones, condicionales, input/output | `phase-1-fundamentals/01-calculator/` |
| **2. Juego: Adivina el Número** | Bucles, aleatoriedad, validación | `phase-1-fundamentals/02-guess-number/` |
| **3. Lista de Tareas (Todo List) en Consola** | Arrays, objetos, CRUD básico | `phase-1-fundamentals/03-todo-cli/` |
| **4. Mini Proyecto: Gestor de Contactos** | Todo junto + persistencia en JSON | `phase-1-fundamentals/04-contacts-manager/` |

### ✅ Criterio de Avance
> Puedes explicar y escribir código que resuelva problemas lógicos sin copiar/pegar. Entiendes QUÉ hace cada línea.
---

## 📋 FASE 2: Frontend Básico - HTML, CSS, JavaScript Vainilla (4-5 semanas)
**Objetivo:** Crear interfaces web interactivas sin frameworks

### Conceptos Clave
- [ ] HTML semántico, formularios, accesibilidad básica
- [ ] CSS: Box model, Flexbox, Grid, Responsive, Variables CSS
- [ ] DOM Manipulation: querySelector, event listeners, createElement
- [ ] Eventos: click, submit, input, keyboard
- [ ] LocalStorage / SessionStorage
- [ ] Fetch API + Promises + Async/Await
- [ ] Manejo de errores (try/catch)

### 🛠️ Proyectos Prácticos

| Proyecto | Qué Aprendes | Archivo |
|----------|--------------|---------|
| **5. Landing Page Responsiva** | HTML/CSS, Flexbox/Grid, Mobile-first | `phase-2-frontend/05-landing-page/` |
| **6. Todo List Web (LocalStorage)** | DOM, eventos, persistencia local | `phase-2-frontend/06-todo-web/` |
| **7. Consumir API Pública (ej. Pokémon, Chuck Norris)** | Fetch, async/await, renderizado dinámico | `phase-2-frontend/07-api-consumer/` |
| **8. Mini Proyecto: Weather App** | API + Geolocation + UI estado carga/error | `phase-2-frontend/08-weather-app/` |

### ✅ Criterio de Avance
> Puedes maquetar cualquier diseño Figma básico, consumir APIs y manejar estados de carga/error en la UI.
---

## 📋 FASE 3: React - El Framework Moderno (5-6 semanas)
**Objetivo:** Pensar en componentes, estado y ciclo de vida

### Conceptos Clave
- [ ] Componentes funcionales + Props
- [ ] useState, useEffect, useContext, useRef
- [ ] Hooks personalizados (custom hooks)
- [ ] Renderizado condicional, listas y keys
- [ ] Formularios controlados + Validación
- [ ] React Router (SPA routing)
- [ ] State lifting / Context API / Zustand (state global)
- [ ] Testing básico (React Testing Library)

### 🛠️ Proyectos Prácticos

| Proyecto | Qué Aprendes | Archivo |
|----------|--------------|---------|
| **9. Migración: Todo List a React** | Componentes, props, useState | `phase-3-react/09-todo-react/` |
| **10. Pokédex con React Router** | Routing, params, useEffect, loading states | `phase-3-react/10-pokedex/` |
| **11. E-commerce Pequeño (Carrito + Context)** | Context API, estado global, localStorage sync | `phase-3-react/11-mini-shop/` |
| **12. Dashboard con Gráficos (Recharts)** | Librerías externas, datos complejos, UI polish | `phase-3-react/12-dashboard/` |

### ✅ Criterio de Avance
> Construyes SPAs completas con routing, estado global, consumo de APIs y buen UX.

---

## 📋 FASE 4: Backend + Base de Datos (5-6 semanas)
**Objetivo:** Crear APIs REST, autenticación y trabajar con bases de datos

### Conceptos Clave (Node.js + Express + PostgreSQL)
- [ ] Servidor HTTP, Express, Middlewares
- [ ] Rutas RESTful, Códigos de estado HTTP
- [ ] PostgreSQL + Prisma ORM (o Sequelize)
- [ ] Migraciones, Seeds, Relaciones (1:N, N:M)
- [ ] Autenticación: JWT, Hash (bcrypt), Refresh tokens
- [ ] Validación (Zod), Manejo de errores centralizado
- [ ] Variables de entorno, Docker básico
- [ ] Testing API (Jest + Supertest)

### 🛠️ Proyectos Prácticos

| Proyecto | Qué Aprendes | Archivo |
|----------|--------------|---------|
| **13. API REST: CRUD de Tareas** | Express, Prisma, PostgreSQL, Validación | `phase-4-backend/13-tasks-api/` |
| **14. Auth System: Register/Login/Protected Routes** | JWT, bcrypt, middleware auth, cookies | `phase-4-backend/14-auth-api/` |
| **15. API Completa: Blog con Usuarios/Posts/Comentarios** | Relaciones, paginación, filtros, búsqueda | `phase-4-backend/15-blog-api/` |

### ✅ Criterio de Avance
> Diseñas esquemas de BD, creas APIs seguras y documentadas (Swagger), manejas auth y errores como un pro.
---

## 📋 FASE 5: Fullstack + Preparación Laboral (4-6 semanas)
**Objetivo:** Unir frontend + backend, deploy, testing, portfolio y entrevista

### Conceptos Clave
- [ ] Conectar React + Express (CORS, Proxy, Variables de entorno)
- [ ] Deploy: Vercel (Frontend) + Railway/Render/Fly.io (Backend + DB)
- [ ] CI/CD básico (GitHub Actions)
- [ ] Testing E2E (Playwright/Cypress)
- [ ] TypeScript (tipado estático) - **MUY IMPORTANTE para trabajos**
- [ ] Performance, SEO básico, Accessibility
- [ ] Preparación técnica: Algoritmos (LeetCode Easy), System Design básico, Preguntas comportamentales

### 🛠️ Proyectos Finales (Portfolio)

| Proyecto | Descripción | Archivo |
|----------|-------------|---------|
| **16. Fullstack App: Task Manager Pro** | React + Express + PostgreSQL + Auth + Deploy | `phase-5-fullstack/16-task-manager-pro/` |
| **17. Proyecto Libre (Tu Idea)** | Algo que te apasione, muestra tu creatividad | `phase-5-fullstack/17-capstone/` |

### ✅ Checklist "Listo para Aplicar"
- [ ] 3-4 proyectos deployed en portfolio (GitHub + Live demo)
- [ ] READMEs profesionales en cada repo
- [ ] CV técnico actualizado + LinkedIn optimizado
- [ ] Resuelves 50+ problemas LeetCode Easy / 20 Medium
- [ ] Practicaste mock interviews (Pramp, interviewing.io)
- [ ] Sabes explicar tus decisiones técnicas en español e inglés

---

## 🎯 Metodología de Estudio (Clave para Aprender)

### Regla de Oro: **Code First, Theory After**
1. **Intenta resolver el problema 20-30 min solo**
2. **Si te atascas → busca documentión/ejemplos específicos**
3. **Escribe el código TÚ (no copies)**
4. **Rompe cosas, experimenta, usa console.log/debugger**
5. **Explica en voz alta qué hace tu código (Rubber Ducking)**

### Estructura de Sesión (2-3 hrs)
```
[15 min] Repaso rápido anterior
[90 min] Código nuevo (proyecto actual)
[15 min] Break (Pomodoro)
[45 min] Refactor / Tests / Documentación
[15 min] Commit + Push + Nota de qué aprendiste
```

### Herramientas Obligatorias desde Día 1
- **VS Code** + Extensiones: ESLint, Prettier, GitLens, Thunder Client
- **Git + GitHub** (commits atómicos, mensajes convencionales)
- **Chrome DevTools** (Elements, Console, Network, Application, Sources)
- **Terminal** (bash/zsh, navegar, git, npm)

---

## 📚 Recursos Curados (Gratuitos y de Calidad)

| Tema | Recurso Principal | Alternativa |
|------|-------------------|-------------|
| JS Fundamentos | [javascript.info](https://javascript.info/) | MDN Web Docs |
| HTML/CSS | [web.dev/learn](https://web.dev/learn/) | Kevin Powell (YouTube) |
| React | [React Official Tutorial](https://react.dev/learn) | Epic React (Kent C. Dodds) |
| Node/Express | [Node.js Docs](https://nodejs.org/en/docs/guides/) | Express.js Guide |
| SQL/PostgreSQL | [PostgreSQL Tutorial](https://www.postgresqltutorial.com/) | SQLBolt |
| Prisma ORM | [Prisma Docs](https://www.prisma.io/docs/) | - |
| TypeScript | [TypeScript Handbook](https://www.typescriptlang.org/docs/) | Matt Pocock (Total TypeScript) |
| Algoritmos | [NeetCode 150](https://neetcode.io/roadmap) | LeetCode 75 |
| System Design | [System Design Primer](https://github.com/donnemartin/system-design-primer) | ByteByteGo |

---

## 🚀 Próximo Paso Inmediato

**Empezamos HOY con Fase 1 - Proyecto 1: Calculadora CLI**

¿Te parece bien el plan? Si sí, creamos el primer proyecto juntos ahora mismo.