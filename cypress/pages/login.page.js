export class LoginPage {
  visit() { cy.visit('/login.html'); }
  usernameInput() { return cy.get('input[name="username"]'); }
  passwordInput() { return cy.get('input[name="password"]'); }
  submitButton() { return cy.get('input[type="submit"]'); }
  login(username, password) {
    this.usernameInput().clear().type(username);
    this.passwordInput().clear().type(password, { log: false });
    this.submitButton().click();
  }
}
