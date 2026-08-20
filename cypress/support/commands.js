Cypress.Commands.add('assertNoConsoleErrors', () => {
  cy.get('@consoleError').should('not.have.been.called');
});
