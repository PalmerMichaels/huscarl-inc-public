import { mockedImports, syntheticClaims, syntheticExposures, syntheticScenarios } from "./data/seed.js";
import { formatCurrency, formatPercent, generateRiskReport } from "./core/riskEngine.js";
import type { ExposureRiskSummary, PortfolioRiskReport, Recommendation, RiskBand, ScenarioSummary } from "./core/types.js";

const report = generateRiskReport(syntheticExposures, syntheticClaims, syntheticScenarios, mockedImports);
const appRoot = document.querySelector<HTMLDivElement>("#app");

if (!appRoot) {
  throw new Error("App root not found");
}

render(appRoot, report);

function render(app: HTMLDivElement, currentReport: PortfolioRiskReport): void {
  app.innerHTML = `
    <div class="shell">
      <section class="hero">
        <div class="hero-copy">
          <p class="eyebrow">Clean-room synthetic risk workspace</p>
          <h1>Corporate risk intelligence without regulated decisions.</h1>
          <p>This original TypeScript demo models a fictional corporate portfolio, blends synthetic claims with exposure factors, and creates management-facing risk program prompts with transparent assumptions.</p>
          <div class="hero-actions">
            <a class="button" href="#recommendations">Review Recommendations</a>
            <a class="button secondary" href="#disclaimer">Read Boundaries</a>
          </div>
        </div>
        <aside class="briefing" aria-label="Portfolio briefing">
          ${briefingRow("Generated", formatDate(currentReport.generatedAt))}
          ${briefingRow("Portfolio Band", titleCase(currentReport.portfolio.riskBand))}
          ${briefingRow("Synthetic Records", `${syntheticExposures.length} exposures / ${syntheticClaims.length} claims`)}
          ${briefingRow("Import Mode", "Mocked and review-only")}
        </aside>
      </section>

      <section class="section metrics" aria-label="Portfolio metrics">
        ${metricCard("Expected Loss", formatCurrency(currentReport.portfolio.expectedLossUSD), "Blended synthetic exposure factors and four-year incurred history.")}
        ${metricCard("Stress Loss", formatCurrency(currentReport.portfolio.stressLossUSD), "Expected loss plus deterministic scenario load.")}
        ${metricCard("Capital At Risk", formatCurrency(currentReport.portfolio.capitalAtRiskUSD), "Modeled excess above fictional appetite thresholds.")}
        ${metricCard("Weighted Loss Ratio", formatPercent(currentReport.portfolio.weightedLossRatio), `${formatCurrency(currentReport.portfolio.totalRevenueUSD)} synthetic revenue base.`)}
      </section>

      <section class="section grid-two">
        <div class="table-panel">
          <div class="panel-header">
            <div>
              <h2>Exposure Workbench</h2>
              <p class="small-note">Filter synthetic business units by modeled risk band.</p>
            </div>
            <select class="risk-filter" id="risk-filter" aria-label="Filter by risk band">
              <option value="all">All bands</option>
              <option value="critical">Critical</option>
              <option value="elevated">Elevated</option>
              <option value="watch">Watch</option>
              <option value="stable">Stable</option>
            </select>
          </div>
          <div id="exposure-table"></div>
        </div>
        <div id="recommendations" class="recommendations" aria-label="Risk recommendations">
          <h2>Risk Program Recommendations</h2>
          ${currentReport.recommendations.map(renderRecommendation).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Scenario Stress Tests</h2>
        <div class="scenario-grid">
          ${currentReport.scenarioSummaries.map(renderScenario).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Model Assumptions</h2>
        <div class="assumptions">
          ${currentReport.assumptions.map((assumption, index) => `
            <article class="assumption-card">
              <span>Assumption ${index + 1}</span>
              <p>${assumption}</p>
            </article>
          `).join("")}
        </div>
      </section>

      <section class="section">
        <h2>Mocked Data Imports</h2>
        <div class="imports">
          ${currentReport.imports.map((item) => `
            <article class="import-card">
              <span>${item.status}</span>
              <strong>${item.source}</strong>
              <p>${item.note}</p>
              <div class="import-meta">
                <span class="meta-chip">${item.records} records</span>
                <span class="meta-chip">${item.lastRun}</span>
              </div>
            </article>
          `).join("")}
        </div>
      </section>

      <section id="disclaimer" class="section disclaimer">
        <strong>Clean-room and non-regulated disclaimer</strong>
        <p>${currentReport.disclaimer} This dashboard uses only synthetic data and mocked integrations. It is not actuarial certification, insurance advice, underwriting, brokerage, legal advice, financial advice, or a basis for real regulated decisions.</p>
      </section>
    </div>
  `;

  const filter = document.querySelector<HTMLSelectElement>("#risk-filter");
  const tableRoot = document.querySelector<HTMLDivElement>("#exposure-table");

  if (!filter || !tableRoot) {
    return;
  }

  const redrawTable = () => {
    const selected = filter.value as RiskBand | "all";
    const summaries = selected === "all"
      ? currentReport.exposureSummaries
      : currentReport.exposureSummaries.filter((summary) => summary.riskBand === selected);
    tableRoot.innerHTML = renderExposureTable(summaries);
  };

  filter.addEventListener("change", redrawTable);
  redrawTable();
}

function renderExposureTable(summaries: ExposureRiskSummary[]): string {
  if (summaries.length === 0) {
    return `<p class="small-note" style="padding: 0 22px 22px;">No synthetic exposures match this filter.</p>`;
  }

  return `
    <table>
      <thead>
        <tr>
          <th>Business Unit</th>
          <th>Band</th>
          <th>Expected Loss</th>
          <th>Stress Loss</th>
          <th>Drivers</th>
        </tr>
      </thead>
      <tbody>
        ${summaries.map((summary) => `
          <tr>
            <td data-label="Business Unit"><strong>${summary.exposure.businessUnit}</strong><br><span class="small-note">${titleCase(summary.exposure.exposureType)} / ${summary.exposure.region}</span></td>
            <td data-label="Band"><span class="pill ${summary.riskBand}">${titleCase(summary.riskBand)}</span></td>
            <td data-label="Expected Loss">${formatCurrency(summary.expectedLossUSD)}<br><span class="small-note">${formatPercent(summary.lossRatio)} loss ratio</span></td>
            <td data-label="Stress Loss">${formatCurrency(summary.stressLossUSD)}<br><span class="small-note">${formatCurrency(summary.capitalAtRiskUSD)} capital at risk</span></td>
            <td data-label="Drivers">${summary.drivers.join("; ")}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}

function renderRecommendation(recommendation: Recommendation): string {
  return `
    <article class="recommendation">
      <span>${recommendation.priority}</span>
      <strong>${recommendation.title}</strong>
      <p>${recommendation.rationale}</p>
      <div class="recommendation-meta">
        <span class="meta-chip">${recommendation.id}</span>
        <span class="meta-chip">${recommendation.evidence}</span>
      </div>
    </article>
  `;
}

function renderScenario(summary: ScenarioSummary): string {
  return `
    <article class="scenario-card">
      <span>${formatPercent(summary.scenario.probability)} synthetic probability</span>
      <strong>${summary.scenario.name}</strong>
      <p>${summary.scenario.narrative}</p>
      <div class="scenario-meta">
        <span class="meta-chip">${summary.impactedExposureCount} exposure groups</span>
        <span class="meta-chip">${formatCurrency(summary.modeledLossUSD)} modeled loss</span>
        <span class="meta-chip">${formatCurrency(summary.expectedContributionUSD)} expected contribution</span>
      </div>
    </article>
  `;
}

function metricCard(label: string, value: string, detail: string): string {
  return `
    <article class="card">
      <span>${label}</span>
      <div class="metric-value">${value}</div>
      <p class="metric-detail">${detail}</p>
    </article>
  `;
}

function briefingRow(label: string, value: string): string {
  return `
    <div class="briefing-row">
      <div class="briefing-label">${label}</div>
      <div class="briefing-value">${value}</div>
    </div>
  `;
}

function titleCase(value: string): string {
  return value
    .split("-")
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ");
}

function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short"
  }).format(new Date(value));
}
