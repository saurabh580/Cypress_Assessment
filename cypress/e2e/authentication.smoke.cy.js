import { LoginPage } from '../pages/login.page';

describe('Authentication smoke', () => {
  it('allows a valid user to sign in', () => {
    const loginPage = new LoginPage();
    loginPage.visit();
    loginPage.login('demouser', 'fashion123');

    cy.location('pathname').should('not.include', 'login');
    cy.contains('Welcome').should('be.visible');
  });
});
