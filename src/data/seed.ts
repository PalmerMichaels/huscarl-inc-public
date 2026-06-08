import type { ClaimHistory, Exposure, LossScenario, MockImport } from "../core/types.js";

export const syntheticExposures: Exposure[] = [
  {
    id: "exp-property-atlantic",
    businessUnit: "Atlantic Manufacturing Campus",
    region: "North America",
    exposureType: "property",
    revenueUSD: 420_000_000,
    assetValueUSD: 310_000_000,
    payrollUSD: 82_000_000,
    controlMaturity: 0.74,
    volatilityFactor: 1.08,
    riskAppetiteUSD: 3_600_000
  },
  {
    id: "exp-cyber-commerce",
    businessUnit: "Digital Commerce Platform",
    region: "Global",
    exposureType: "cyber",
    revenueUSD: 260_000_000,
    assetValueUSD: 38_000_000,
    payrollUSD: 44_000_000,
    controlMaturity: 0.61,
    volatilityFactor: 1.24,
    riskAppetiteUSD: 2_100_000
  },
  {
    id: "exp-casualty-field",
    businessUnit: "Field Services Network",
    region: "United States",
    exposureType: "casualty",
    revenueUSD: 180_000_000,
    assetValueUSD: 58_000_000,
    payrollUSD: 118_000_000,
    controlMaturity: 0.66,
    volatilityFactor: 1.16,
    riskAppetiteUSD: 2_400_000
  },
  {
    id: "exp-supply-pacific",
    businessUnit: "Pacific Supplier Corridor",
    region: "Asia-Pacific",
    exposureType: "supply-chain",
    revenueUSD: 340_000_000,
    assetValueUSD: 76_000_000,
    payrollUSD: 21_000_000,
    controlMaturity: 0.58,
    volatilityFactor: 1.34,
    riskAppetiteUSD: 3_000_000
  },
  {
    id: "exp-do-board",
    businessUnit: "Public Company Governance",
    region: "Global",
    exposureType: "directors-officers",
    revenueUSD: 510_000_000,
    assetValueUSD: 24_000_000,
    payrollUSD: 34_000_000,
    controlMaturity: 0.72,
    volatilityFactor: 1.18,
    riskAppetiteUSD: 1_900_000
  },
  {
    id: "exp-property-inland",
    businessUnit: "Inland Distribution Sites",
    region: "North America",
    exposureType: "property",
    revenueUSD: 150_000_000,
    assetValueUSD: 126_000_000,
    payrollUSD: 28_000_000,
    controlMaturity: 0.81,
    volatilityFactor: 0.94,
    riskAppetiteUSD: 1_800_000
  }
];

export const syntheticClaims: ClaimHistory[] = [
  { exposureId: "exp-property-atlantic", year: 2022, incurredUSD: 1_940_000, claimCount: 5, narrative: "Fictional wind and water damage cluster" },
  { exposureId: "exp-property-atlantic", year: 2023, incurredUSD: 2_260_000, claimCount: 6, narrative: "Fictional equipment breakdown events" },
  { exposureId: "exp-property-atlantic", year: 2024, incurredUSD: 1_480_000, claimCount: 4, narrative: "Fictional contained property losses" },
  { exposureId: "exp-property-atlantic", year: 2025, incurredUSD: 2_820_000, claimCount: 7, narrative: "Fictional storm remediation" },
  { exposureId: "exp-cyber-commerce", year: 2022, incurredUSD: 690_000, claimCount: 3, narrative: "Fictional social engineering response" },
  { exposureId: "exp-cyber-commerce", year: 2023, incurredUSD: 1_340_000, claimCount: 4, narrative: "Fictional outage recovery" },
  { exposureId: "exp-cyber-commerce", year: 2024, incurredUSD: 1_120_000, claimCount: 4, narrative: "Fictional vendor incident review" },
  { exposureId: "exp-cyber-commerce", year: 2025, incurredUSD: 1_760_000, claimCount: 5, narrative: "Fictional response services" },
  { exposureId: "exp-casualty-field", year: 2022, incurredUSD: 1_250_000, claimCount: 8, narrative: "Fictional fleet and premises claims" },
  { exposureId: "exp-casualty-field", year: 2023, incurredUSD: 1_520_000, claimCount: 9, narrative: "Fictional field injury claims" },
  { exposureId: "exp-casualty-field", year: 2024, incurredUSD: 1_310_000, claimCount: 7, narrative: "Fictional third-party liability events" },
  { exposureId: "exp-casualty-field", year: 2025, incurredUSD: 1_880_000, claimCount: 10, narrative: "Fictional litigation reserve movement" },
  { exposureId: "exp-supply-pacific", year: 2022, incurredUSD: 2_180_000, claimCount: 2, narrative: "Fictional supplier delay" },
  { exposureId: "exp-supply-pacific", year: 2023, incurredUSD: 2_740_000, claimCount: 3, narrative: "Fictional port disruption" },
  { exposureId: "exp-supply-pacific", year: 2024, incurredUSD: 2_430_000, claimCount: 3, narrative: "Fictional single-source component shortage" },
  { exposureId: "exp-supply-pacific", year: 2025, incurredUSD: 3_160_000, claimCount: 4, narrative: "Fictional logistics rerouting" },
  { exposureId: "exp-do-board", year: 2022, incurredUSD: 740_000, claimCount: 1, narrative: "Fictional governance inquiry response" },
  { exposureId: "exp-do-board", year: 2023, incurredUSD: 940_000, claimCount: 2, narrative: "Fictional securities disclosure review" },
  { exposureId: "exp-do-board", year: 2024, incurredUSD: 860_000, claimCount: 1, narrative: "Fictional regulatory correspondence" },
  { exposureId: "exp-do-board", year: 2025, incurredUSD: 1_210_000, claimCount: 2, narrative: "Fictional governance remediation" },
  { exposureId: "exp-property-inland", year: 2022, incurredUSD: 610_000, claimCount: 3, narrative: "Fictional sprinkler leakage" },
  { exposureId: "exp-property-inland", year: 2023, incurredUSD: 780_000, claimCount: 3, narrative: "Fictional warehouse repair" },
  { exposureId: "exp-property-inland", year: 2024, incurredUSD: 520_000, claimCount: 2, narrative: "Fictional yard equipment loss" },
  { exposureId: "exp-property-inland", year: 2025, incurredUSD: 670_000, claimCount: 2, narrative: "Fictional roof repair" }
];

export const syntheticScenarios: LossScenario[] = [
  {
    id: "scenario-cat",
    name: "Coastal Wind Aggregation",
    probability: 0.08,
    severityMultiplier: 2.9,
    affectedExposureTypes: ["property", "supply-chain"],
    narrative: "Synthetic event that stresses property damage and delayed inbound components."
  },
  {
    id: "scenario-ransomware",
    name: "Identity Provider Outage",
    probability: 0.12,
    severityMultiplier: 2.4,
    affectedExposureTypes: ["cyber", "directors-officers"],
    narrative: "Synthetic security and governance scenario with customer notification workload."
  },
  {
    id: "scenario-litigation",
    name: "Fleet Injury Litigation Spike",
    probability: 0.07,
    severityMultiplier: 2.1,
    affectedExposureTypes: ["casualty"],
    narrative: "Synthetic liability scenario for adverse severity development."
  },
  {
    id: "scenario-supplier",
    name: "Tier-Two Supplier Shutdown",
    probability: 0.1,
    severityMultiplier: 2.6,
    affectedExposureTypes: ["supply-chain", "directors-officers"],
    narrative: "Synthetic revenue-at-risk scenario with governance disclosure coordination."
  }
];

export const mockedImports: MockImport[] = [
  {
    source: "Claims bordereau CSV",
    status: "mocked",
    lastRun: "2026-06-08 09:00 UTC",
    records: 24,
    note: "Seeded from fictional incurred amounts in the repository."
  },
  {
    source: "Exposure management system",
    status: "review-only",
    lastRun: "2026-06-08 09:02 UTC",
    records: 6,
    note: "No live system connection; values are deterministic sample records."
  },
  {
    source: "Finance planning extract",
    status: "mocked",
    lastRun: "2026-06-08 09:05 UTC",
    records: 6,
    note: "Synthetic revenue, payroll, and asset values only."
  },
  {
    source: "Governance calendar",
    status: "queued",
    lastRun: "Not connected",
    records: 0,
    note: "Placeholder for a future mocked review workflow; no identity or calendar API calls."
  }
];
