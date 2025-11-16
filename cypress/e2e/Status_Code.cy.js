describe('Status Code Validation', () => {
  it('should validate status codes of all links on homepage', () => {
    // Visit the homepage of the application.
    cy.visit('/'); 
    cy.get('a').each(($link) => {
      const href = $link.prop('href');
      if (href && href.startsWith('http')) {
        cy.request({
          url: href,
          failOnStatusCode: false
        }).then((response) => {
          expect([200, 301, 302]).to.include(response.status);
          expect(response.status).not.to.be.within(400, 499);
        });
      }
    });
  });
});
