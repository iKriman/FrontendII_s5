# Rumbo — Desarrollo Frontend II · Semana 6

**Estudiante:** Ignacio Kriman  
**Asignatura:** PFY2202 — Desarrollo Frontend II  
**Actividad:** Formativa 4 — Desarrollando y ejecutando pruebas unitarias

Rumbo es una aplicación React para explorar destinos, consultar vuelos y hoteles y organizar un plan de viaje. El catálogo y las opciones son simulados; no se realizan reservas ni cobros reales. Esta versión conserva el código funcional de la semana 5 y agrega pruebas automatizadas.

## Requisitos y ejecución

Node.js 22.12 o posterior, npm y conexión a internet para instalar dependencias. Desde la carpeta que contiene `package.json`:

```bash
npm install
npm run dev
```

Abrir la dirección que indique Vite (normalmente http://localhost:5173). La primera instalación actualiza el archivo `package-lock.json` original con las nuevas dependencias de pruebas; guardar ese archivo actualizado en GitHub. Después se puede usar `npm ci`.

## Pruebas automatizadas

```bash
npm test
npm run test:coverage
npm run build
```

- Jest ejecuta pruebas de lógica, servicios y componentes.
- React Testing Library simula interacciones y comprueba resultados visibles en el DOM mediante jsdom.
- MSW intercepta las llamadas REST y GraphQL durante las pruebas con `setupServer`; comparte los handlers de la aplicación y evita llamadas reales a un backend.
- Apollo Client se utiliza en las pruebas integradas de GraphQL con caché y consultas reales contra los handlers simulados.
- Babel transforma JavaScript y JSX para Jest; el entorno de pruebas proporciona las APIs web de Node necesarias para MSW.

### Organización de los 25 casos de prueba

| Archivo | Casos | Alcance |
| --- | ---: | --- |
| `tests/travel.test.js` | 4 | Validaciones, disponibilidad, selección, cálculo de precios y esquema GraphQL |
| `tests/services.test.js` | 6 | REST, errores, recuperación, contrato, caché y GraphQL |
| `tests/components.test.jsx` | 5 | FlightCard, HotelCard, TripSearch, ServiceError y Loading |
| `tests/app.test.jsx` | 10 | Navegación, catálogo, filtros, recuperación, GraphQL, formularios y plan completo |

Las pruebas usan fechas del catálogo simulado (enero a marzo de 2027). Se aíslan las respuestas mock y se detienen los clientes Apollo al terminar cada prueba de aplicación.

### Cobertura

Jest recoge cobertura de todos los archivos JS y JSX de `src/`, incluidos los puntos de arranque. Se exige un mínimo global de 50% en sentencias, funciones y líneas. La pauta de logro completo requiere superar el 50% en los tres indicadores. Se genera una tabla en consola y un informe HTML en `coverage/index.html`, además de `coverage/coverage-summary.json` y `coverage/lcov.info`.



