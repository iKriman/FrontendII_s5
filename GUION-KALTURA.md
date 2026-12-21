# Guion para la presentación de la evaluación final

Duración sugerida: 6–8 minutos. Grabar pantalla y narración propia en Kaltura.

1. **Introducción (30 s).** Soy Ignacio Kriman. Presento Lecturas para Todos, biblioteca de consulta sin login ni CRUD.
2. **Catálogo (1 min).** Ejecutar npm run dev. Mostrar títulos, autores, ISBN, copias disponibles y prestadas, lectores activos. Seleccionar Narrativa y buscar ISBN 9780525433477. Explicar el límite de diez por género.
3. **Detalles y usuarios (1 min).** Abrir La casa de los espíritus, mostrar dos préstamos, fechas y devolución pendiente. Abrir Camila Rojas desde el detalle. Volver a Usuarios y consultar Matías Soto, donde se ve una devolución efectiva. Mostrar usuario sin préstamos.
4. **Diseño y navegación (45 s).** Cambiar a ancho móvil en DevTools, comprobar una columna y navegación, explicar HashRouter y página 404. Mostrar estado activo y enlace de salto.
5. **Código e integraciones (1,5 min).** Mostrar App.jsx, Layout, store/library.js y useResource.js. Explicar Redux Toolkit y requestId. En Network mostrar GET api/books, GET api/users y POST graphql con operación e ID. Abrir handlers.js, data.js y api/library.js. Explicar MSW, respuestas mock y mensajes en español.
6. **Calidad (1–2 min).** Mostrar npm run format:check, npm run lint y npm run test:coverage; leer resultados reales. Cerrar Vite, ejecutar npm run test:e2e y mostrar los cinco flujos y el informe coverage-e2e. Si falla, explicar y corregir antes de finalizar.
7. **Cierre (30 s).** Mostrar repositorio público, README, workflow Pages y sitio publicado. Confirmar el alcance de solo lectura.

Antes de subir, comprobar audio, legibilidad del editor y que se vean las pruebas reales. Subir el video mediante Kaltura según las instrucciones del AVA.
