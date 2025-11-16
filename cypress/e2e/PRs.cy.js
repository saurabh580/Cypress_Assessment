describe('GitHub Pull Request Report', () => {
  it('should fetch open PRs and save them as a CSV file', () => {
    cy.request('https://api.github.com/repos/appwrite/appwrite/pulls').then((response) => {
        // Defining how the file will be edited
      const csvRows = response.body.map(pr =>
        `"${pr.title}","${pr.created_at}","${pr.user.login}"`);

      const csvContent = 'Title,Created At,Author\n' + csvRows.join('\n');

      // Call to write the file
      cy.task('writeCSV', { filename: 'open_prs.csv', content: csvContent });
    });
  });
});
