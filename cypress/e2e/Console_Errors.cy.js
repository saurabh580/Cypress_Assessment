describe('About page console health', () => {
  it('loads without console errors', () => {
    cy.visit('/about.html', {
      onBeforeLoad(win) {
        cy.spy(win.console, 'error').as('consoleError');
      },
    });

    cy.assertNoConsoleErrors();
  });
});
