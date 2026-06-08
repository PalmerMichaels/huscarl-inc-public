import assert from "node:assert/strict";
import { syntheticClaims, syntheticExposures, syntheticScenarios, mockedImports } from "../dist/data/seed.js";
import { generateRiskReport, REQUIRED_DISCLAIMER } from "../dist/core/riskEngine.js";

const report = generateRiskReport(syntheticExposures, syntheticClaims, syntheticScenarios, mockedImports);
const sum = (values) => values.reduce((total, value) => total + value, 0);
const round = (value) => Math.round(value);

assert.equal(report.exposureSummaries.length, syntheticExposures.length, "all exposures are summarized");
assert.equal(report.scenarioSummaries.length, syntheticScenarios.length, "all scenarios are summarized");
assert.equal(
  round(report.portfolio.expectedLossUSD),
  round(sum(report.exposureSummaries.map((summary) => summary.expectedLossUSD))),
  "portfolio expected loss reconciles to exposure summaries"
);
assert.equal(
  round(report.portfolio.capitalAtRiskUSD),
  round(sum(report.exposureSummaries.map((summary) => summary.capitalAtRiskUSD))),
  "portfolio capital at risk reconciles to exposure summaries"
);
assert.ok(report.portfolio.stressLossUSD > report.portfolio.expectedLossUSD, "stress loss exceeds expected loss");
assert.ok(report.recommendations.length >= 3, "recommendations are generated");
assert.ok(report.recommendations.every((item) => item.rationale && item.evidence), "recommendations include rationale and evidence");
assert.ok(report.imports.every((item) => item.status !== "production"), "imports remain mocked or review-only");

const lowerDisclaimer = `${report.disclaimer} ${REQUIRED_DISCLAIMER}`.toLowerCase();
for (const required of [
  "no actuarial certification",
  "insurance advice",
  "underwriting",
  "brokerage",
  "legal",
  "financial advice",
  "no real regulated decisions"
]) {
  assert.ok(lowerDisclaimer.includes(required), `disclaimer includes ${required}`);
}

console.log("Risk engine validation passed");
