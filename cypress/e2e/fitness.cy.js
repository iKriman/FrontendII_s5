describe('FitTrack: flujos principales', () => {
    beforeEach(() => { cy.visit('/', { onBeforeLoad: (win) => win.localStorage.clear() }); cy.contains('6 entrenamientos disponibles').should('be.visible'); });
    it('busca y filtra entrenamientos', () => {
        cy.get('select').select('Fuerza');
        cy.get('article').should('have.length', 2);
        cy.get('input[type=search]').type('Tren');
        cy.get('article').should('have.length', 1).and('contain', 'Tren inferior');
        cy.get('input[type=search]').clear().type('sin coincidencias');
        cy.contains('No encontramos entrenamientos.').should('be.visible');
    });
    it('consulta detalles individuales de GraphQL', () => {
        cy.get('[aria-label="Ver detalle de Cardio esencial"]').click();
        cy.contains('Jumping jacks').should('be.visible');
        cy.contains('180 kcal estimadas').should('be.visible');
        cy.contains('3 × 15').should('be.visible');
        cy.screenshot('detalle-entrenamiento');
    });
    it('registra una rutina y completa el entrenamiento', () => {
        cy.get('[aria-label="Ver detalle de Cardio esencial"]').click();
        cy.contains('button', 'Añadir a mi plan').click();
        cy.contains('button', 'Añadido a mi plan').should('be.disabled');
        cy.contains('a', 'Ir a mi plan').click();
        cy.get('[aria-label="Completar Cardio esencial"]').check();
        cy.contains('Progreso: 100%').should('be.visible');
        cy.reload();
        cy.get('[aria-label="Completar Cardio esencial"]').should('be.checked');
        cy.screenshot('plan-completado');
    });
    it('elimina una rutina y muestra el estado vacío', () => {
        cy.get('[aria-label="Ver detalle de Cardio esencial"]').click();
        cy.contains('button', 'Añadir a mi plan').click();
        cy.contains('a', 'Ir a mi plan').click();
        cy.get('[aria-label="Eliminar Cardio esencial"]').click();
        cy.contains('Tu plan está vacío').should('be.visible');
    });
    it('navega en móvil y recupera una ruta inexistente', () => {
        cy.viewport(390, 844);
        cy.screenshot('catalogo-movil');
        cy.visit('/#/inexistente');
        cy.contains('Página no encontrada').should('be.visible');
        cy.contains('a', 'Volver al inicio').click();
        cy.contains('6 entrenamientos disponibles').should('be.visible');
    });
});
