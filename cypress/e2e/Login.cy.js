import { LoginPage } from '../pages/login.page';

describe('Authentication regression', () => {
  it('rejects invalid credentials with a visible outcome', () => {
    const loginPage = new LoginPage();
    loginPage.visit();
    loginPage.login('invalid-user', 'invalid-password');

    cy.location('pathname').should('include', 'login');
    cy.contains(/invalid|incorrect|failed/i).should('be.visible');
  });
});
