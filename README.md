# FitTrack — Semana 8

**Ignacio Kriman · Desarrollo Frontend II (PFY2202) · Evaluación sumativa**

Aplicación React para explorar entrenamientos y registrar un plan personal. Los datos y las calorías son ficticios y tienen fines educativos; no son recomendaciones médicas ni mediciones reales.

## Instalación y ejecución

Requiere Node.js 22.12 o superior y npm. Desde la raíz:

```bash
npm install
npm run dev
```

Abrir la URL de Vite. MSW inicializa el service worker antes del renderizado. No se necesita servidor externo ni credenciales. La instalación regenera el worker oficial de la versión instalada.

## Funcionalidades y arquitectura

- Catálogo REST: `GET api/workouts`, búsqueda y categoría; título, duración y nivel.
- Detalle GraphQL: `POST graphql`, operación `WorkoutDetail($id: ID!)`; ejercicios, repeticiones y calorías estimadas. Se usa fetch con el protocolo GraphQL (no requiere Apollo).
- Mi plan: alta sin duplicados, marcar/desmarcar como realizado, eliminar, estadísticas y persistencia en localStorage.
- HashRouter, rutas dinámicas, 404, navegación activa, enlace de salto, foco y diseño adaptable.
- `src/pages`: vistas; `src/components`: piezas reutilizables; `src/api`: clientes HTTP; `src/mocks`: datos centralizados y handlers MSW; `src/lib`: lógica y hook de carga.
- Los mismos handlers REST/GraphQL se emplean en navegador y en Jest mediante setupServer. El almacenamiento local no es una API remota.

## Calidad

```bash
npm run format
npm run lint
npm run test:coverage
npm run build
npm run test:e2e
```

`test:e2e` arranca Vite y ejecuta Cypress automáticamente; detener cualquier servidor que ocupe el puerto 5173. Para modo interactivo, iniciar `npm run dev` y en otra terminal ejecutar `npm run e2e:open`.

Jest mide todos los módulos JS/JSX de src, incluido el punto de entrada. Umbral obligatorio: 70% en statements, functions y lines. Objetivo de la pauta: 90%. No se declara cobertura real hasta ejecutar las pruebas. El reporte HTML se encuentra en `coverage/index.html`. El resumen JSON está en `coverage/coverage-summary.json`.

### Matriz de pruebas

| Suite | Escenarios |
| --- | --- |
| app.test.jsx | Catálogo, filtros, detalle, plan, persistencia, errores y reintentos, vacío, 404, almacenamiento y navegación |
| plan.test.js | Alta, duplicados, progreso, eliminar, datos corruptos, almacenamiento inaccesible |
| api.test.js | Contratos REST, GraphQL, errores HTTP |
| fitness.cy.js | Búsqueda, detalle, completar y persistir, eliminar, móvil y 404 |

ESLint incluye reglas recomendadas de JavaScript, JSX y React Hooks. Prettier mantiene la presentación del código. No se incluyen dependencias, resultados inventados ni capturas ajenas al proyecto.

## Entrega GitHub

Repositorio: `fitness-ignacio-kriman-PFY2202`. Crear el repositorio y subir el contenido de esta carpeta, incluido el lockfile generado por npm. El workflow ejecuta lint, cobertura, build y Cypress. No publicar datos personales adicionales.

Para GitHub Pages, configurar Pages con GitHub Actions o publicar `docs` tras ejecutar `npm run build:pages`. La base de Vite se configura mediante `.env.production.local` con `VITE_BASE_PATH=/fitness-ignacio-kriman-PFY2202/` cuando se publica bajo esa ruta; para localhost o dominio raíz dejar `/`. HashRouter evita errores al recargar rutas internas. Servir la aplicación por localhost o HTTPS para MSW.

## Evidencias

Ver `evidencias/README.md`. Los resultados de ejecución todavía deben verificarse en un entorno con dependencias instaladas.
