# Lecturas para Todos — Evaluación Final Transversal

Ignacio Kriman · Desarrollo Frontend II (PFY2202) · Semana 9.

Aplicación de consulta de una biblioteca, sin autenticación ni operaciones de creación, edición o eliminación. Los usuarios, préstamos, existencias e identificadores son datos demostrativos.

## Instalar y ejecutar

Node.js 22.12 o posterior. En la carpeta del proyecto:

```bash
npm ci
npm run dev
```

Abrir la URL de Vite. MSW debe iniciarse antes de renderizar el sistema; no se necesita backend externo. Localhost o HTTPS son necesarios para el service worker.

## Funciones

- Catálogo con género, búsqueda por título, autor o ISBN y límite de diez por género, incluso cuando se selecciona Todos.
- Disponibilidad, ejemplares prestados, título, autor, ISBN y nombres de lectores actuales.
- Detalle de libro e historial de préstamos (fecha inicial, devolución prevista y real).
- Listado de usuarios y ficha individual con libros solicitados y sus fechas.
- Navegación con HashRouter, búsqueda y género compartidos mediante Redux Toolkit, estados de carga, error y reintento, ruta 404, foco y navegación accesible.
- La interfaz se adapta a pantallas pequeñas con Tailwind CSS. Las tablas permiten desplazamiento horizontal sin desbordar toda la página.

## Arquitectura

- `src/App.jsx`: rutas.
- `src/components`: layout, estados de servicio y tabla reutilizable.
- `src/pages`: catálogo, usuarios y detalle.
- `src/store`: Redux Toolkit, estado de solicitudes, filtros y protección contra respuestas antiguas mediante identificadores de solicitud.
- `src/api`: clientes Fetch. Traduce errores de conexión, HTTP, JSON y GraphQL.
- `src/mocks`: datos y manejadores MSW comunes al navegador y Jest.

REST: GET api/books y GET api/users. GraphQL: POST graphql con operaciones BookDetail y UserDetail, variables id. Los préstamos activos determinan las copias disponibles y sus lectores.

## Calidad y pruebas

```bash
npm run format:check
npm run lint
npm run test:coverage
npm run build
npm run test:e2e
```

Cerrar Vite antes de test:e2e; el comando inicia y detiene el servidor automáticamente. Para modo interactivo: npm run dev:e2e y, en otra terminal, npm run e2e:open.

Jest/RTL: 16 casos, cubren API, contratos inválidos, red, recuperación, detalles, filtros, navegación, fechas, estado vacío, usuarios, foco y respuestas tardías. Umbral 90% en sentencias, funciones y líneas. El informe HTML está en coverage/index.html.

Cypress: cinco casos, cubren filtro, detalle, navegación entre libro/usuario, fechas de devolución, diseño móvil y ruta desconocida. Vite instrumenta el código con Istanbul en modo e2e; Cypress reúne contadores de ejecución y escribe el informe en coverage-e2e/index.html y coverage-e2e/coverage-summary.json. El umbral de líneas debe superar 50%. No se confunde cantidad de casos con cobertura.

## Resultados comprobados y pendientes

Jest: 16 pruebas aprobadas, 96,32% sentencias, 96,72% funciones, 95,79% líneas y 98,75% ramas. ESLint, Prettier y compilación comprobados. La carpeta evidencias contiene capturas reales de Chromium, informe Jest y medición independiente en navegador. La descarga del ejecutable de Cypress fue bloqueada por HTTP 403 en el entorno de preparación; Cypress debe ejecutarse en un entorno con su binario instalado. La medición independiente del navegador no sustituye el informe Cypress solicitado.

## GitHub Pages y entrega

Crear repositorio público biblioteca-ignacio-kriman-PFY2202. Subir los archivos del ZIP, sin node_modules ni informes generados. En Settings → Pages → Source seleccionar GitHub Actions. Ejecutar el workflow Publicar biblioteca en GitHub Pages. La base Vite es relativa en producción y se puede parametrizar con VITE_BASE_PATH. El workflow de calidad no bloquea la publicación. Compartir el enlace público y la URL del repositorio.

La guía del examen solicita un HTML con el nombre Semana1 aunque la evaluación sea semana 9. Se incluye una copia del HTML de entrada con el nombre solicitado; depende de los demás recursos React y debe entregarse junto al código fuente. La aplicación se ejecuta mediante Vite.

Consultar GUION-KALTURA.md para grabar la presentación de funcionamiento, integraciones y pruebas. No se incluye un video grabado ni publicación remota.

Medición independiente de navegador (Chromium): 87,50% sentencias, 93,44% funciones, 89,07% líneas y 82,50% ramas. Se verificaron filtros, detalle, relaciones libro-usuario, fechas y ausencia de desbordamiento horizontal a 390 px. No corresponde a una ejecución de Cypress.
