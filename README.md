# Cypress E2E Framework

A scalable Cypress framework with environment-aware URLs, production-safe artifacts, retries, and CI execution.

## Quick start

```bash
cp .env.example .env
npm ci
npm test
```

## Scripts

- `npm test` — run the complete suite headlessly.
- `npm run test:open` / `npm run test:headed` — local interactive investigation.
- `npm run test:smoke` — run critical-path specs ending in `.smoke.cy.js`.
- `npm run test:auth` / `npm run test:api` — focused UI or API coverage.
- `npm run test:external` — generate a GitHub PR CSV after setting `GITHUB_REPOSITORY`.
- `npm run test:staging` — select the staging URL from your environment configuration.

## Layout

```text
cypress/
  e2e/          # product scenarios and API contracts
  pages/        # reusable page interactions
  support/      # cross-suite commands
  artifacts/    # runtime screenshots, videos, and downloads (ignored)
artifacts/      # generated reports (ignored)
```

Keep real credentials and environment values in `.env` locally and CI secret variables in hosted environments. The default login data is only for this public demo app; replace it with a product-specific session strategy before using the suite for release validation.

Included samples cover successful and rejected sign-in, browser-console health, opt-in API health checks, and an opt-in GitHub PR CSV report. The GitHub report writes only under `artifacts/reports`, preventing tests from writing to arbitrary repository paths.
