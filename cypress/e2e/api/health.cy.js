describe('API health contract', () => {
  it('responds successfully within the service SLO', function () {
    const apiBaseUrl = Cypress.env('apiBaseUrl');
    if (!apiBaseUrl) this.skip();

    const startedAt = Date.now();
    cy.request({ url: `${apiBaseUrl}/health`, failOnStatusCode: false }).then((response) => {
      expect(response.status, response.body).to.eq(200);
      expect(Date.now() - startedAt).to.be.lessThan(2_000);
    });
  });
});
