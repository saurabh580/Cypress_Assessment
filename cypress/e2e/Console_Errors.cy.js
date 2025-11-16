describe('About Page Console Check', () => {
  it('should load the About page without any console errors', () => {
    // Below url takes us to About page  url
    cy.visit('/about.html', {
      onBeforeLoad(win) {
        // Putting spy on console errors
        cy.spy(win.console, 'error').as('consoleError');
      }
    });

    cy.get('@consoleError').should('not.have.been.called');
  });
});
