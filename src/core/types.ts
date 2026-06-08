export type ExposureType = "property" | "cyber" | "casualty" | "supply-chain" | "directors-officers";

export type RiskBand = "stable" | "watch" | "elevated" | "critical";

export interface Exposure {
  id: string;
  businessUnit: string;
  region: string;
  exposureType: ExposureType;
  revenueUSD: number;
  assetValueUSD: number;
  payrollUSD: number;
  controlMaturity: number;
  volatilityFactor: number;
  riskAppetiteUSD: number;
}

export interface ClaimHistory {
  exposureId: string;
  year: number;
  incurredUSD: number;
  claimCount: number;
  narrative: string;
}

export interface LossScenario {
  id: string;
  name: string;
  probability: number;
  severityMultiplier: number;
  affectedExposureTypes: ExposureType[];
  narrative: string;
}

export interface MockImport {
  source: string;
  status: "mocked" | "queued" | "review-only";
  lastRun: string;
  records: number;
  note: string;
}

export interface ExposureRiskSummary {
  exposure: Exposure;
  historicalAverageLossUSD: number;
  expectedLossUSD: number;
  stressLossUSD: number;
  capitalAtRiskUSD: number;
  lossRatio: number;
  frequencyRate: number;
  riskBand: RiskBand;
  drivers: string[];
}

export interface ScenarioSummary {
  scenario: LossScenario;
  impactedExposureCount: number;
  modeledLossUSD: number;
  expectedContributionUSD: number;
}

export interface Recommendation {
  id: string;
  priority: "near-term" | "monitor" | "program-design";
  title: string;
  rationale: string;
  evidence: string;
}

export interface PortfolioRiskReport {
  generatedAt: string;
  exposureSummaries: ExposureRiskSummary[];
  scenarioSummaries: ScenarioSummary[];
  recommendations: Recommendation[];
  imports: MockImport[];
  assumptions: string[];
  disclaimer: string;
  portfolio: {
    totalRevenueUSD: number;
    totalInsurableValueUSD: number;
    expectedLossUSD: number;
    stressLossUSD: number;
    capitalAtRiskUSD: number;
    weightedLossRatio: number;
    riskBand: RiskBand;
  };
}
