# Huscarl Inc. Clean-Room Implementation Plan

## Confirmed Scope
- Repository: `huscarl-inc-public`
- Remote: `https://github.com/PalmerMichaels/huscarl-inc-public.git`
- Company concept: Huscarl Inc., actuarial intelligence for corporate risk managers.
- Implementation boundary: build an original public-copy demo using only synthetic data, original UI, original calculations, and mocked imports.
- Exclusions: no proprietary code, private data, regulated workflows, credentialed actuarial opinions, underwriting decisions, brokerage activity, insurance placement, legal advice, financial advice, or access-control bypasses.

## Product Demo Direction
- Create a runnable TypeScript browser app for corporate risk analytics.
- Use synthetic exposures, claims histories, and scenario assumptions.
- Include actuarial-style calculations for expected loss, stress loss, loss ratio, volatility, and capital-at-risk indicators.
- Surface risk program recommendations with clearly labeled model assumptions and limitations.
- Mock data import status for finance, claims, and exposure systems without connecting to real services.

## Milestones
1. Scaffold a minimal TypeScript web app with deterministic build and local serve scripts.
2. Add synthetic seed data for exposures, claims, loss scenarios, and mocked imports.
3. Implement risk analytics calculations and recommendation logic in TypeScript.
4. Build an original dashboard UI showing portfolio metrics, scenarios, recommendations, assumptions, imports, and disclaimers.
5. Add validation scripts/tests for calculation invariants and disclaimer coverage.
6. Document setup, validation commands, clean-room boundaries, and non-regulated disclaimer in `README.md`.
7. Run validation, commit on `main`, push to `origin main`, and report results.

## Validation Plan
- Run `npm install` to install declared development dependencies.
- Run `npm run build` to compile TypeScript and assemble the static app.
- Run `npm test` to validate calculation outputs and required disclaimers.
- Run `npm run validate` as the full verification command.
- Confirm `git status --short` is clean after committing and pushing.
