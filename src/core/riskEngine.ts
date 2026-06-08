import type {
  ClaimHistory,
  Exposure,
  ExposureRiskSummary,
  LossScenario,
  MockImport,
  PortfolioRiskReport,
  Recommendation,
  RiskBand,
  ScenarioSummary
} from "./types.js";

const exposureLossRates = {
  property: { revenue: 0.0019, asset: 0.0038, payroll: 0.0003 },
  cyber: { revenue: 0.0032, asset: 0.0004, payroll: 0.0011 },
  casualty: { revenue: 0.0011, asset: 0.0006, payroll: 0.0066 },
  "supply-chain": { revenue: 0.0045, asset: 0.0013, payroll: 0.0002 },
  "directors-officers": { revenue: 0.0026, asset: 0.0001, payroll: 0.0005 }
} as const;

export const REQUIRED_DISCLAIMER =
  "Clean-room synthetic demo only. No actuarial certification, insurance advice, underwriting, brokerage, legal, or financial advice. No real regulated decisions.";

export const MODEL_ASSUMPTIONS = [
  "Exposure loss costs are deterministic synthetic factors by risk category, blended with four-year average incurred losses when history exists.",
  "Control maturity reduces modeled loss costs; volatility factors increase modeled uncertainty and capital-at-risk indicators.",
  "Scenario losses are stress illustrations using synthetic probability and severity multipliers, not probabilistic capital models.",
  "Mock imports represent read-only placeholder statuses and never connect to real finance, claims, identity, or policy systems.",
  REQUIRED_DISCLAIMER
];

export function generateRiskReport(
  exposures: Exposure[],
  claims: ClaimHistory[],
  scenarios: LossScenario[],
  imports: MockImport[]
): PortfolioRiskReport {
  const exposureSummaries = exposures.map((exposure) => summarizeExposure(exposure, claims, scenarios));
  const scenarioSummaries = summarizeScenarios(exposureSummaries, scenarios);
  const expectedLossUSD = sum(exposureSummaries.map((summary) => summary.expectedLossUSD));
  const stressLossUSD = Math.max(sum(exposureSummaries.map((summary) => summary.stressLossUSD)), expectedLossUSD);
  const totalRevenueUSD = sum(exposures.map((exposure) => exposure.revenueUSD));
  const totalInsurableValueUSD = sum(exposures.map((exposure) => exposure.assetValueUSD));
  const capitalAtRiskUSD = sum(exposureSummaries.map((summary) => summary.capitalAtRiskUSD));
  const weightedLossRatio = totalRevenueUSD === 0 ? 0 : expectedLossUSD / totalRevenueUSD;

  return {
    generatedAt: "2026-06-08T00:00:00.000Z",
    exposureSummaries,
    scenarioSummaries,
    recommendations: buildRecommendations(exposureSummaries, scenarioSummaries),
    imports,
    assumptions: MODEL_ASSUMPTIONS,
    disclaimer: REQUIRED_DISCLAIMER,
    portfolio: {
      totalRevenueUSD,
      totalInsurableValueUSD,
      expectedLossUSD,
      stressLossUSD,
      capitalAtRiskUSD,
      weightedLossRatio,
      riskBand: bandFromRatio(stressLossUSD / Math.max(expectedLossUSD, 1), weightedLossRatio)
    }
  };
}

function summarizeExposure(
  exposure: Exposure,
  claims: ClaimHistory[],
  scenarios: LossScenario[]
): ExposureRiskSummary {
  const claimsForExposure = claims.filter((claim) => claim.exposureId === exposure.id);
  const historicalAverageLossUSD = averageAnnualLoss(claimsForExposure);
  const rate = exposureLossRates[exposure.exposureType];
  const inherentLoss =
    exposure.revenueUSD * rate.revenue + exposure.assetValueUSD * rate.asset + exposure.payrollUSD * rate.payroll;
  const controlAdjustment = 1.22 - exposure.controlMaturity * 0.58;
  const modeledLoss = inherentLoss * controlAdjustment * exposure.volatilityFactor;
  const expectedLossUSD = historicalAverageLossUSD > 0 ? modeledLoss * 0.62 + historicalAverageLossUSD * 0.38 : modeledLoss;
  const relevantScenarios = scenarios.filter((scenario) => scenario.affectedExposureTypes.includes(exposure.exposureType));
  const scenarioLoad = relevantScenarios.reduce(
    (total, scenario) => total + scenario.probability * scenario.severityMultiplier,
    0
  );
  const stressLossUSD = expectedLossUSD * (1.28 + scenarioLoad);
  const capitalAtRiskUSD = Math.max(stressLossUSD - exposure.riskAppetiteUSD, expectedLossUSD * exposure.volatilityFactor * 0.22, 0);
  const lossRatio = exposure.revenueUSD === 0 ? 0 : expectedLossUSD / exposure.revenueUSD;
  const years = new Set(claimsForExposure.map((claim) => claim.year)).size || 1;
  const frequencyRate = sum(claimsForExposure.map((claim) => claim.claimCount)) / years;
  const riskBand = bandFromRatio(stressLossUSD / Math.max(exposure.riskAppetiteUSD, 1), lossRatio);

  return {
    exposure,
    historicalAverageLossUSD,
    expectedLossUSD,
    stressLossUSD,
    capitalAtRiskUSD,
    lossRatio,
    frequencyRate,
    riskBand,
    drivers: buildDrivers(exposure, historicalAverageLossUSD, lossRatio, frequencyRate, relevantScenarios.length)
  };
}

function summarizeScenarios(
  summaries: ExposureRiskSummary[],
  scenarios: LossScenario[]
): ScenarioSummary[] {
  return scenarios.map((scenario) => {
    const impacted = summaries.filter((summary) =>
      scenario.affectedExposureTypes.includes(summary.exposure.exposureType)
    );
    const modeledLossUSD = sum(impacted.map((summary) => summary.expectedLossUSD * scenario.severityMultiplier));
    return {
      scenario,
      impactedExposureCount: impacted.length,
      modeledLossUSD,
      expectedContributionUSD: modeledLossUSD * scenario.probability
    };
  });
}

function buildRecommendations(
  summaries: ExposureRiskSummary[],
  scenarios: ScenarioSummary[]
): Recommendation[] {
  const recommendations: Recommendation[] = [];
  const elevated = summaries.filter((summary) => summary.riskBand === "elevated" || summary.riskBand === "critical");
  const largestScenario = [...scenarios].sort((left, right) => right.expectedContributionUSD - left.expectedContributionUSD)[0];
  const weakControls = [...summaries]
    .filter((summary) => summary.exposure.controlMaturity < 0.68)
    .sort((left, right) => right.expectedLossUSD - left.expectedLossUSD);

  if (elevated.length > 0) {
    const namedUnits = elevated.map((summary) => summary.exposure.businessUnit).join(", ");
    recommendations.push({
      id: "risk-review",
      priority: "near-term",
      title: "Schedule a risk committee review for elevated segments",
      rationale: "Synthetic stress loss exceeds the stated appetite threshold for one or more business units.",
      evidence: `${namedUnits} require management review before any real-world decision process.`
    });
  }

  if (largestScenario) {
    recommendations.push({
      id: "scenario-planning",
      priority: "program-design",
      title: `Run tabletop planning for ${largestScenario.scenario.name}`,
      rationale: "The scenario has the largest modeled expected contribution in this synthetic portfolio.",
      evidence: `${largestScenario.impactedExposureCount} exposure groups impacted with ${formatCurrency(largestScenario.expectedContributionUSD)} expected contribution.`
    });
  }

  if (weakControls[0]) {
    recommendations.push({
      id: "control-roadmap",
      priority: "monitor",
      title: "Prioritize control maturity improvements before coverage design discussions",
      rationale: "Control maturity is the main modeled lever for reducing synthetic expected loss.",
      evidence: `${weakControls[0].exposure.businessUnit} has the highest expected loss among lower-control segments.`
    });
  }

  recommendations.push({
    id: "data-governance",
    priority: "program-design",
    title: "Keep imported data in review-only mode until validated by qualified teams",
    rationale: "The demo intentionally uses mocked imports and synthetic data boundaries.",
    evidence: REQUIRED_DISCLAIMER
  });

  return recommendations;
}

function buildDrivers(
  exposure: Exposure,
  historicalAverageLossUSD: number,
  lossRatio: number,
  frequencyRate: number,
  scenarioCount: number
): string[] {
  const drivers = [`${labelExposureType(exposure.exposureType)} exposure in ${exposure.region}`];

  if (historicalAverageLossUSD > 0) {
    drivers.push(`${formatCurrency(historicalAverageLossUSD)} four-year average incurred loss`);
  }

  if (exposure.controlMaturity < 0.7) {
    drivers.push("control maturity below portfolio target");
  }

  if (lossRatio > 0.006) {
    drivers.push(`${formatPercent(lossRatio)} expected loss ratio`);
  }

  if (frequencyRate > 2.5) {
    drivers.push(`${frequencyRate.toFixed(1)} claims per active year`);
  }

  if (scenarioCount > 0) {
    drivers.push(`${scenarioCount} active synthetic stress scenarios`);
  }

  return drivers;
}

function averageAnnualLoss(claims: ClaimHistory[]): number {
  if (claims.length === 0) {
    return 0;
  }

  const years = new Set(claims.map((claim) => claim.year));
  return sum(claims.map((claim) => claim.incurredUSD)) / years.size;
}

function bandFromRatio(stressToAppetiteRatio: number, lossRatio: number): RiskBand {
  if (stressToAppetiteRatio >= 1.35 || lossRatio >= 0.012) {
    return "critical";
  }

  if (stressToAppetiteRatio >= 1 || lossRatio >= 0.0075) {
    return "elevated";
  }

  if (stressToAppetiteRatio >= 0.72 || lossRatio >= 0.0045) {
    return "watch";
  }

  return "stable";
}

function labelExposureType(type: Exposure["exposureType"]): string {
  return type
    .split("-")
    .map((segment) => segment[0]?.toUpperCase() + segment.slice(1))
    .join(" ");
}

function sum(values: number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: Math.abs(value) >= 1_000_000 ? "compact" : "standard",
    maximumFractionDigits: Math.abs(value) >= 1_000_000 ? 1 : 0
  }).format(value);
}

export function formatPercent(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "percent",
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(value);
}
