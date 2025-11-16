describe('Login Test', () => {
  it('should login successfully with valid credentials', () => {
    cy.visit('/login.html');
    // Using CSS selector here as it's clean and fast. I'll assume the 'name' attribute is stable for now.
    // If this changes or becomes unreliable, we can switch to XPath by installing plugin.
    cy.get('input[name="username"]').type('demouser');
    cy.get('input[name="password"]').type('fashion123');
    cy.get('input[type="submit"]').click();
    //We can also use[//cy.get('form').submit();]
    cy.url().should('not.include', 'login');
    cy.contains('Welcome').should('exist');
  });
});
