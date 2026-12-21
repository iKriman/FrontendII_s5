describe('Biblioteca: flujos completos', () => {
  beforeEach(() => {
    cy.visit('/');
    cy.get('[data-testid=book-card]').should('have.length.greaterThan', 0);
  });
  afterEach(() => {
    cy.window().then((win) => cy.task('coverage', win.__coverage__ || null));
  });
  it('filtra género y busca ISBN', () => {
    cy.get('[data-testid=genre]').select('Narrativa');
    cy.get('[data-testid=book-card]').each((card) => expect(card.text()).to.include('Narrativa'));
    cy.get('[data-testid=search]').type('9780525433477');
    cy.get('[data-testid=book-card]')
      .should('have.length', 1)
      .find('[data-testid=available]')
      .should('contain', '3');
  });
  it('consulta detalle y usuario prestatario', () => {
    cy.get('[data-testid=book-card]').first().find('[data-testid=book-detail]').click();
    cy.location('hash').should('include', '/libros/');
    cy.get('[data-testid=loan-row]').should('have.length.greaterThan', 0).first().find('a').click();
    cy.location('hash').should('include', '/usuarios/');
    cy.get('[data-testid=loan-row]').should('have.length.greaterThan', 0);
  });
  it('navega a usuarios y consulta fechas de devolución', () => {
    cy.get('[data-testid=nav-users]').click();
    cy.get('[data-testid=user-card]').eq(1).click();
    cy.get('[data-testid=loan-row]').should('have.length.greaterThan', 0);
    cy.contains('2026-11-19').should('be.visible');
  });
  it('verifica diseño móvil y navegación', () => {
    cy.viewport(390, 844);
    cy.get('[data-testid=book-grid]')
      .should('be.visible')
      .then((grid) =>
        expect(getComputedStyle(grid[0]).gridTemplateColumns.split(' ')).to.have.length(1),
      );
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(390));
    cy.get('[data-testid=nav-users]').should('be.visible').click();
    cy.get('[data-testid=user-card]').first().click();
    cy.get('[data-testid=loan-row]').should('have.length.greaterThan', 0);
    cy.document().then((doc) => expect(doc.documentElement.scrollWidth).to.be.at.most(390));
  });
  it('ruta desconocida y regreso', () => {
    cy.visit('/#/inexistente');
    cy.contains('Página no encontrada').should('be.visible');
    cy.get('[data-testid=nav-books]').click();
    cy.get('[data-testid=book-card]').should('have.length.greaterThan', 0);
  });
});
