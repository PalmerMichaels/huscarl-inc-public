# Huscarl Inc. Public Clean-Room Demo

This repository contains an original TypeScript demo for a corporate risk analytics workspace inspired by the public company scope for Huscarl Inc. It uses synthetic exposures, synthetic claims histories, deterministic actuarial-style calculations, and mocked imports only.

## Clean-Room Disclaimer

This is a clean-room public-copy implementation. It does not use proprietary code, private data, proprietary assets, real customer data, real integrations, access-control bypasses, or regulated decision workflows.

This demo provides no actuarial certification, insurance advice, underwriting, brokerage, legal, or financial advice. It must not be used for real regulated decisions, insurance placement, underwriting, pricing, reserving, capital allocation, legal review, or financial reporting.

## What It Demonstrates

- Synthetic corporate exposure portfolio across property, cyber, casualty, supply chain, and directors-and-officers risk.
- Synthetic claims history and loss scenario assumptions.
- Actuarial-style expected loss, stress loss, loss ratio, volatility, and capital-at-risk indicators.
- Risk program recommendations with model assumptions and limitation notices.
- Mocked imports for claims, exposure, finance, and governance systems.
- Browser dashboard with no real network integrations.

## Setup

```bash
npm install
npm run validate
npm start
```

Open `http://localhost:4173` after `npm start`.

## Scripts

- `npm run build`: compiles TypeScript and copies static assets to `dist/`.
- `npm test`: builds and runs deterministic validation checks.
- `npm run validate`: full validation command, currently equivalent to `npm test`.
- `npm start`: serves the built app locally on port `4173`.

## Data Boundaries

All seed data in `src/data/seed.ts` is fictional. Mock import connectors only display deterministic status messages and never connect to external systems.

## Validation Coverage

The validation script checks that portfolio totals reconcile to exposure-level results, stress loss exceeds expected loss, recommendations are generated, mocked imports remain non-production, and required non-regulated disclaimers are present.
