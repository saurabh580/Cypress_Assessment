describe('GitHub pull-request report', () => {
  it('exports open pull requests when explicitly enabled', function () {
    if (!Cypress.env('runExternal') || !Cypress.env('githubRepository')) this.skip();

    cy.request({
      url: `https://api.github.com/repos/${Cypress.env('githubRepository')}/pulls`,
      qs: { state: 'open', per_page: 100 },
      headers: { Accept: 'application/vnd.github+json' },
    }).then(({ status, body }) => {
      expect(status).to.eq(200);
      const escape = (value) => `"${String(value ?? '').replace(/"/g, '""')}"`;
      const rows = body.map((pr) => [escape(pr.title), escape(pr.created_at), escape(pr.user.login)].join(','));
      cy.task('writeCsvReport', { filename: 'open_prs.csv', content: `Title,Created At,Author\n${rows.join('\n')}\n` });
    });
  });
});
