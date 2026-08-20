const { defineConfig } = require('cypress');
const { mkdirSync, writeFileSync } = require('node:fs');
const { join, basename } = require('node:path');

require('dotenv').config();

const environment = process.env.TEST_ENV ?? process.env.ENV ?? 'production';
const baseUrls = {
  local: process.env.LOCAL_URL,
  staging: process.env.STAGING_URL,
  production: process.env.PRODUCTION_URL,
};
const baseUrl = process.env.BASE_URL ?? baseUrls[environment];

if (!baseUrl) {
  throw new Error(`No base URL configured for TEST_ENV=${environment}. Set BASE_URL or configure the environment URL.`);
}

module.exports = defineConfig({
  e2e: {
    baseUrl,
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    screenshotsFolder: 'cypress/artifacts/screenshots',
    videosFolder: 'cypress/artifacts/videos',
    downloadsFolder: 'cypress/artifacts/downloads',
    video: true,
    screenshotOnRunFailure: true,
    retries: { runMode: 2, openMode: 0 },
    defaultCommandTimeout: 8_000,
    requestTimeout: 15_000,
    pageLoadTimeout: 30_000,
    setupNodeEvents(on, config) {
      on('task', {
        writeCsvReport({ filename, content }) {
          const reportDirectory = join(config.projectRoot, 'artifacts', 'reports');
          mkdirSync(reportDirectory, { recursive: true });
          writeFileSync(join(reportDirectory, basename(filename)), content, 'utf8');
          return null;
        },
      });
      return config;
    },
  },
  env: {
    apiBaseUrl: process.env.API_BASE_URL,
    runExternal: process.env.RUN_EXTERNAL === 'true',
    githubRepository: process.env.GITHUB_REPOSITORY,
  },
});
