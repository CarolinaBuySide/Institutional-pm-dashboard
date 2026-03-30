(function () {
  const data = window.dashboardData;
  const useEmbeddedDeploymentMap = true;
  let interactiveMap;
  let mapLayers;
  let mapOfflineMode = false;

  if (!data) {
    return;
  }

  const state = {
    activePortfolio: "nvda",
    activeValuation: "nvda",
    activeMarketTab: "ev",
    selectedRisk: { row: 0, column: "nvda" },
    selectedMapId: data.map.locations[0].id,
    mapMode: "av",
    mapFilters: {
      operator: "all",
      evRelevance: "all",
      regulation: "all",
      stage: "all",
      view: "global"
    },
    scenarioPreset: "base",
    scenarioSliders: { ...data.scenario.presets.base },
    prices: Object.fromEntries(
      Object.entries(data.valuations).map(([key, item]) => [key, item.currentPrice])
    )
  };

  const sliderMeta = [
    {
      key: "avAdoption",
      label: "AV adoption speed",
      description: "Over the next 24 months, how quickly does commercial rollout move from pilots into repeat local demand?"
    },
    {
      key: "uberCapture",
      label: "Uber economic capture",
      description: "How much economics does Uber keep from routing, demand aggregation, and fleet services if AV supply scales?"
    },
    {
      key: "computeIntensity",
      label: "Compute intensity per AV mile",
      description: "How compute-heavy does the operated mile remain once fleets move from demo mode into scaled service?"
    },
    {
      key: "claimsImprovement",
      label: "Claims improvement vs human baseline",
      description: "How much do AV fleets improve claims and incident outcomes versus human-driven miles over a real operating period?"
    },
    {
      key: "regulatoryFriction",
      label: "Regulatory friction",
      description: "Higher values mean slower permits, weaker launch cadence, and less portability across cities."
    },
    {
      key: "electrification",
      label: "EV / fleet electrification intensity",
      description: "How quickly do fleets shift toward electrified, centrally managed vehicles that make AV economics easier to scale?"
    }
  ];

  const mapModes = [
    { key: "av", label: "AV dispatch" },
    { key: "ev", label: "EV commercialization / relevance" },
    { key: "regulation", label: "Regulatory bottleneck" },
    { key: "portfolio", label: "Portfolio relevance" }
  ];

  const offlineContinents = [
    "M68,136 L118,92 L188,78 L254,98 L286,138 L273,176 L236,199 L220,225 L164,231 L123,214 L93,183 Z",
    "M228,236 L261,262 L276,323 L258,395 L233,451 L201,421 L191,352 L203,288 Z",
    "M395,106 L428,95 L468,111 L496,132 L493,168 L452,188 L420,172 L399,146 Z",
    "M440,182 L478,205 L495,241 L501,306 L476,378 L434,396 L401,348 L397,278 L416,219 Z",
    "M505,104 L586,82 L658,87 L720,112 L762,152 L792,186 L812,246 L777,283 L730,277 L698,237 L645,223 L603,184 L552,171 L528,144 Z",
    "M740,344 L788,352 L814,389 L782,426 L726,406 L714,372 Z",
    "M798,147 L835,154 L866,173 L888,209 L867,232 L828,225 L805,194 Z"
  ];

  document.addEventListener("DOMContentLoaded", init);

  function init() {
    if (!useEmbeddedDeploymentMap) {
      initInteractiveMap();
    }
    renderHero();
    renderPortfolio();
    renderValuationTabs();
    renderValuation();
    renderScenarioEngine();
    renderRiskFramework();
    renderMarketTabs();
    renderMarket();
    if (useEmbeddedDeploymentMap) {
      renderEmbeddedMapSummary();
      renderEmbeddedMapControls();
    } else {
      renderMapControls();
      renderMap();
    }
    renderEvidence();
    renderConclusion();
    bindStaticInputs();
    initGraphTooltips();
    initRevealObserver();
    initSectionObserver();
  }

  function bindStaticInputs() {
    const priceInput = document.getElementById("valuationPriceInput");
    priceInput.addEventListener("input", (event) => {
      const nextValue = Number(event.target.value);

      if (!Number.isFinite(nextValue) || nextValue <= 0) {
        return;
      }

      state.prices[state.activeValuation] = nextValue;
      renderValuation();
    });
  }

  function renderEmbeddedMapSummary() {
    const locations = data.map.locations;
    const corridors = data.map.corridors;
    const commercialCount = locations.filter((location) => location.stage === "commercial").length;
    const averageDispatch = Math.round(corridors.reduce((sum, corridor) => sum + corridor.intensity, 0) / corridors.length);
    const averageConstraint = Math.round(
      locations.reduce((sum, location) => sum + computeRegulatoryLimit(location), 0) / locations.length
    );

    document.getElementById("mapKpis").innerHTML = `
      <div class="map-kpi">
        <span class="map-kpi-label">Tracked hubs</span>
        <strong>${locations.length}</strong>
        <span class="map-kpi-note">Current global footprint</span>
      </div>
      <div class="map-kpi">
        <span class="map-kpi-label">Commercial hubs</span>
        <strong>${commercialCount}</strong>
        <span class="map-kpi-note">Cities with live paid service</span>
      </div>
      <div class="map-kpi">
        <span class="map-kpi-label">Dispatch intensity</span>
        <strong>${averageDispatch} / 100</strong>
        <span class="map-kpi-note">Weighted by corridor maturity</span>
      </div>
      <div class="map-kpi">
        <span class="map-kpi-label">Regulatory drag</span>
        <strong>${averageConstraint} / 100</strong>
        <span class="map-kpi-note">Higher means tighter launch limits</span>
      </div>
    `;
  }

  function renderEmbeddedMapControls() {
    const container = document.getElementById("mapControlsBar");
    const frame = document.getElementById("worldMapFrame");

    if (!container || !frame) {
      return;
    }

    container.innerHTML = `
      <span class="map-controls-label">Map Layers</span>
      <label class="map-control-toggle">
        <input type="checkbox" data-iframe-control="toggleCurrentOps" checked>
        <span>Current Ops</span>
      </label>
      <label class="map-control-toggle">
        <input type="checkbox" data-iframe-control="togglePipeline">
        <span>Pipeline</span>
      </label>
      <label class="map-control-toggle">
        <input type="checkbox" data-iframe-control="toggleRegulatory">
        <span>Regulatory</span>
      </label>
      <span class="map-control-sep" aria-hidden="true"></span>
      <span class="map-controls-label">Base Map</span>
      <div class="map-basemap-group" role="group" aria-label="Basemap">
        <button type="button" class="map-basemap-button active" data-basemap="dark">Dark Matter</button>
        <button type="button" class="map-basemap-button" data-basemap="osm">OpenStreetMap</button>
      </div>
      <span class="map-controls-note">Current Ops is on by default. Regulatory polygons load only when toggled on.</span>
    `;

    const syncControlsToFrame = () => {
      const frameDoc = frame.contentDocument;
      const frameWindow = frame.contentWindow;

      if (!frameDoc || !frameWindow) {
        return;
      }

      container.querySelectorAll("[data-iframe-control]").forEach((input) => {
        input.addEventListener("change", () => {
          if (!frameWindow.mapBridge) {
            return;
          }

          const layerKeyMap = {
            toggleCurrentOps: "currentOps",
            togglePipeline: "pipeline",
            toggleRegulatory: "regulatory"
          };

          frameWindow.mapBridge.setLayerVisibility(layerKeyMap[input.dataset.iframeControl], input.checked);
        });
      });

      container.querySelectorAll("[data-basemap]").forEach((button) => {
        button.addEventListener("click", () => {
          if (!frameWindow.mapBridge) {
            return;
          }

          frameWindow.mapBridge.setBasemap(button.dataset.basemap);

          container.querySelectorAll("[data-basemap]").forEach((item) => item.classList.remove("active"));
          button.classList.add("active");
        });
      });
    };

    if (frame.contentDocument?.readyState === "complete") {
      syncControlsToFrame();
    } else {
      frame.addEventListener("load", syncControlsToFrame, { once: true });
    }
  }

  function renderHero() {
    document.getElementById("heroTitle").textContent = data.meta.title;
    document.getElementById("heroSubtitle").textContent = data.meta.subtitle;
    document.getElementById("heroMeta").textContent = data.meta.researchDate;
    document.getElementById("heroThesis").textContent = data.meta.thesis;
    document.getElementById("heroMigration").textContent = data.meta.migration;
    document.getElementById("whyItMatters").textContent = data.meta.whyItMatters;

    document.getElementById("heroPortfolioStrip").innerHTML = data.portfolio
      .map(
        (item) => `
          <button type="button" class="summary-chip" data-portfolio-jump="${item.key}">
            <span class="direction-dot ${item.direction.toLowerCase() === "short" ? "short" : ""}"></span>
            <strong>${item.symbol}</strong>
            <span>${item.direction} / ${item.role}</span>
          </button>
        `
      )
      .join("");

    document.getElementById("flowFrom").innerHTML = data.meta.flow.from
      .map((item) => `<div class="flow-pill">${item}</div>`)
      .join("");

    document.getElementById("flowTo").innerHTML = data.meta.flow.to
      .map((item) => `<div class="flow-pill to">${item}</div>`)
      .join("");

    document.getElementById("heroMetrics").innerHTML = data.meta.heroMetrics
      .map(
        (metric) => `
          <div class="metric-card hero-signal-card">
            <div class="signal-top">
              <p class="metric-label">${metric.label}</p>
              <span class="micro-note">${metric.asOf}</span>
            </div>
            <div class="signal-value">${metric.display}</div>
            <p class="metric-note">${metric.read}</p>
          </div>
        `
      )
      .join("");

    document.querySelectorAll("[data-portfolio-jump]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activePortfolio = button.dataset.portfolioJump;
        renderPortfolio();
        scrollToSection("portfolio");
      });
    });
  }

  function renderPortfolio() {
    const grid = document.getElementById("portfolioGrid");
    grid.innerHTML = data.portfolio
      .map((item) => {
        const active = item.key === state.activePortfolio ? "active" : "";
        const directionClass = item.direction.toLowerCase() === "short" ? "short" : "long";

        return `
          <button type="button" class="portfolio-card ${active}" data-portfolio-card="${item.key}">
            <div class="portfolio-top">
              <div class="ticker-stack">
                <strong>${item.symbol}</strong>
                <span>${item.name}</span>
              </div>
              <span class="direction-chip ${directionClass}">${item.direction}</span>
            </div>
            <p class="portfolio-role">${item.role}</p>
            <div class="watch-items">
              <span class="tag-pill">${item.horizon}</span>
              <span class="tag-pill">Conviction ${item.conviction}/10</span>
            </div>
            <p class="portfolio-market-view"><strong>Market:</strong> ${item.marketExpectation}</p>
            <p class="portfolio-market-view"><strong>Our view:</strong> ${item.ourView}</p>
            <div class="watch-items">
              ${item.watchItems.map((watch) => `<span class="tag-pill">${watch}</span>`).join("")}
            </div>
            <div class="conviction-track">
              <div class="conviction-meta">
                <span>Conviction</span>
                <strong>${item.conviction} / 10</strong>
              </div>
              <div class="conviction-bar">
                <div class="conviction-fill" style="width:${item.conviction * 10}%"></div>
              </div>
            </div>
          </button>
        `;
      })
      .join("");

    document.querySelectorAll("[data-portfolio-card]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activePortfolio = button.dataset.portfolioCard;
        renderPortfolio();
      });
    });

    renderPortfolioDetail();
  }

  function renderPortfolioDetail() {
    const item = data.portfolio.find((entry) => entry.key === state.activePortfolio);
    const panel = document.getElementById("portfolioDetail");

    panel.innerHTML = `
      <div class="card-head">
        <p class="card-kicker">Bottom-up security selection matrix</p>
        <span class="micro-note">${item.symbol} / ${item.direction} / ${item.horizon}</span>
      </div>
      <h3>${item.name}: ${item.role}</h3>
      <div class="detail-grid">
        <div class="detail-block">
          <h4>Market expectation</h4>
          <p>${item.marketExpectation}</p>
        </div>
        <div class="detail-block">
          <h4>Our view</h4>
          <p>${item.ourView}</p>
        </div>
        <div class="detail-block">
          <h4>What is mispriced</h4>
          <p>${item.mispriced}</p>
        </div>
        <div class="detail-block">
          <h4>Why this is the best expression</h4>
          <p>${item.bestExpression}</p>
        </div>
        <div class="detail-block">
          <h4>What confirms it</h4>
          <p>${item.confirms}</p>
        </div>
        <div class="detail-block">
          <h4>What breaks it</h4>
          <p>${item.breaks}</p>
        </div>
      </div>
      <div class="detail-actions">
        <button type="button" class="action-button" data-open-valuation="${item.key}">Open valuation workbench</button>
        <button type="button" class="ghost-button" data-open-scenario="${item.key}">View scenario exposure</button>
      </div>
    `;

    panel.querySelector("[data-open-valuation]").addEventListener("click", (event) => {
      state.activeValuation = event.currentTarget.dataset.openValuation;
      renderValuationTabs();
      renderValuation();
      scrollToSection("valuation");
    });

    panel.querySelector("[data-open-scenario]").addEventListener("click", () => {
      scrollToSection("scenario");
    });
  }

  function renderValuationTabs() {
    const tabs = document.getElementById("valuationTabs");
    tabs.innerHTML = Object.values(data.valuations)
      .map((item) => {
        const key = item.symbol.toLowerCase();
        return `
          <button type="button" class="tab-pill ${state.activeValuation === key ? "active" : ""}" data-valuation-tab="${key}">
            ${item.symbol}
          </button>
        `;
      })
      .join("");

    tabs.querySelectorAll("[data-valuation-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeValuation = button.dataset.valuationTab;
        renderValuationTabs();
        renderValuation();
      });
    });
  }

  function renderValuation() {
    const item = data.valuations[state.activeValuation];
    const currentPrice = state.prices[state.activeValuation];
    const baseCase = item.scenarios.find((scenario) => scenario.key === "base");
    const bullCase = item.scenarios.find((scenario) => scenario.key === "bull");
    const bearCase = item.scenarios.find((scenario) => scenario.key === "bear");
    const baseReturn = computePositionReturn(item.direction, currentPrice, baseCase.target);
    const bullReturn = computePositionReturn(item.direction, currentPrice, bullCase.target);
    const bearReturn = computePositionReturn(item.direction, currentPrice, bearCase.target);

    document.getElementById("valuationPriceInput").value = currentPrice;

    document.getElementById("valuationSummary").innerHTML = `
      <div class="summary-header">
        <div>
          <p class="card-kicker">Valuation workbench</p>
          <h3>${item.name} (${item.symbol})</h3>
          <p>${capitalize(item.direction)} expression / ${item.horizon} / ${item.assumptionDate}</p>
        </div>
        <span class="direction-chip ${item.direction}">${capitalize(item.direction)}</span>
      </div>
      <div class="valuation-badges">
        <div class="valuation-badge">
          <strong>Base fair value</strong>
          <span>${formatCurrency(baseCase.target)}</span>
        </div>
        <div class="valuation-badge">
          <strong>Position return to base</strong>
          <span>${formatSignedPercent(baseReturn)}</span>
        </div>
        <div class="valuation-badge">
          <strong>Bull case capture</strong>
          <span>${formatSignedPercent(bullReturn)}</span>
        </div>
        <div class="valuation-badge">
          <strong>Break case</strong>
          <span>${formatSignedPercent(bearReturn)}</span>
        </div>
      </div>
      <div class="valuation-grid">
        <div class="detail-block">
          <h4>Market expectation</h4>
          <p>${item.marketExpectation}</p>
        </div>
        <div class="detail-block">
          <h4>Our view</h4>
          <p>${item.ourView}</p>
        </div>
        <div class="detail-block">
          <h4>Priced in vs not priced in</h4>
          <p><strong>Priced in:</strong> ${item.pricedIn}</p>
          <p style="margin-top:10px;"><strong>Not priced in:</strong> ${item.notPricedIn}</p>
        </div>
        <div class="detail-block">
          <h4>Assumption frame</h4>
          <div class="assumption-list">
            ${item.assumptions.map((entry) => `<div class="assumption-row"><span>${entry.label}</span><strong>${entry.value}</strong></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="detail-block" style="margin-top:16px;">
        <h4>PM framing</h4>
        <p><strong>Key driver:</strong> ${item.keyDriver}</p>
        <p style="margin-top:10px;"><strong>Why this expression:</strong> ${item.whyBest}</p>
      </div>
    `;

    document.getElementById("valuationSparkline").innerHTML = buildSparkline(
      item.chartLabels,
      item.pricePath,
      item.direction === "short" ? "Path to lower fair value" : "Path to higher fair value",
      true
    );

    renderWaterfall(document.getElementById("valuationWaterfall"), currentPrice, item.bridge);
    renderValuationScenarioTable(item, currentPrice);
    renderSensitivityMatrix(item, currentPrice, baseCase.target);
    renderMustBeTrue(item);
    renderFinancialDepth(item);
    renderModelAudit(item);
    renderValuationMonitor(item);
  }

  function renderValuationScenarioTable(item, currentPrice) {
    document.getElementById("valuationScenarioHead").innerHTML = `
      <tr>
        <th>Case</th>
        <th>Target</th>
        <th>Key assumptions</th>
        <th>What has to happen</th>
      </tr>
    `;

    document.getElementById("valuationScenarioBody").innerHTML = item.scenarios
      .map((scenario) => {
        const returnValue = computePositionReturn(item.direction, currentPrice, scenario.target);

        return `
          <tr>
            <td><span class="case-chip ${scenario.key}">${scenario.label}</span></td>
            <td>
              <strong>${formatCurrency(scenario.target)}</strong><br>
              <span>${formatSignedPercent(returnValue)}</span>
            </td>
            <td>${scenario.driverA}<br>${scenario.driverB}<br>${scenario.driverC}</td>
            <td>${scenario.narrative}</td>
          </tr>
        `;
      })
      .join("");
  }

  function renderSensitivityMatrix(item, currentPrice, baseTarget) {
    const wrapper = document.getElementById("valuationSensitivity");
    let closest = { row: 0, column: 0, distance: Number.POSITIVE_INFINITY };

    item.sensitivity.values.forEach((row, rowIndex) => {
      row.forEach((value, columnIndex) => {
        const distance = Math.abs(value - baseTarget);
        if (distance < closest.distance) {
          closest = { row: rowIndex, column: columnIndex, distance };
        }
      });
    });

    wrapper.innerHTML = `
      <table class="sensitivity-table">
        <thead>
          <tr>
            <th>${item.sensitivity.rowLabel} \\ ${item.sensitivity.columnLabel}</th>
            ${item.sensitivity.columns.map((column) => `<th>${column}</th>`).join("")}
          </tr>
        </thead>
        <tbody>
          ${item.sensitivity.rows
            .map(
              (row, rowIndex) => `
                <tr>
                  <th>${row}</th>
                  ${item.sensitivity.values[rowIndex]
                    .map((value, columnIndex) => {
                      const active = rowIndex === closest.row && columnIndex === closest.column ? "active" : "";
                      return `
                        <td class="${active}" style="${buildSensitivityCellStyle(value, item.direction, currentPrice)}" tabindex="0" data-graph-tooltip="${buildSensitivityTooltip(item, row, columnIndex, value, currentPrice)}">
                          ${formatCurrency(value)}
                        </td>
                      `;
                    })
                    .join("")}
                </tr>
              `
            )
            .join("")}
        </tbody>
      </table>
      <p class="matrix-caption">Base cell is highlighted. Cyan supports the position, amber is closer to market, and red challenges the thesis.</p>
    `;
  }

  function renderMustBeTrue(item) {
    document.getElementById("valuationMustTrue").innerHTML = `
      <div class="must-list">
        ${item.mustBeTrue.map((point) => `<div class="must-item"><p>${point}</p></div>`).join("")}
      </div>
    `;
  }

  function renderFinancialDepth(item) {
    document.getElementById("financialDepthMeta").textContent = item.financialDate || "";
    document.getElementById("financialDepth").innerHTML = `
      <p class="financial-source">${item.sourceLine || ""}</p>
      <div class="financial-grid">
        ${item.financialSnapshot
          .map(
            (entry) => `
              <div class="financial-cell">
                <span>${entry.label}</span>
                <strong>${entry.value}</strong>
                <p>${entry.note}</p>
              </div>
            `
          )
          .join("")}
      </div>
    `;
  }

  function renderModelAudit(item) {
    document.getElementById("modelAudit").innerHTML = `
      <div class="audit-table-wrap">
        <table class="audit-table">
          <thead>
            <tr>
              <th>Driver</th>
              <th>Market base case</th>
              <th>Our underwriting</th>
            </tr>
          </thead>
          <tbody>
            ${item.modelAudit
              .map(
                (row) => `
                  <tr>
                    <td><strong>${row.driver}</strong></td>
                    <td>${row.market}</td>
                    <td>${row.underwriting}</td>
                  </tr>
                `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderValuationMonitor(item) {
    document.getElementById("valuationMonitor").innerHTML = `
      <div class="monitor-list">
        ${item.operatingMonitor
          .map(
            (entry) => `
              <div class="monitor-item">
                <h4>${entry.title}</h4>
                <p>${entry.body}</p>
              </div>
            `
          )
          .join("")}
      </div>
    `;
  }

  function renderWaterfall(host, currentPrice, bridge) {
    const steps = [];
    let cumulative = currentPrice;
    bridge.forEach((step, index) => {
      const start = cumulative;
      const end = index === 0 ? currentPrice : currentPrice + bridge.slice(1, index + 1).reduce((sum, item) => sum + item.delta, 0);
      cumulative = end;
      steps.push({
        label: step.label,
        start,
        end,
        cumulative: end,
        delta: end - start
      });
    });

    const values = steps.flatMap((step) => [step.start, step.end]);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;

    host.innerHTML = steps
      .map((step, index) => {
        const left = ((Math.min(step.start, step.end) - min) / range) * 100;
        const width = index === 0 ? 1.1 : Math.max((Math.abs(step.end - step.start) / range) * 100, 1.6);
        const type = step.delta >= 0 ? "positive" : "negative";
        return `
          <div class="waterfall-row" tabindex="0" data-graph-tooltip="${step.label}: ${formatCurrency(step.cumulative)} (${formatSignedCurrency(step.delta)})">
            <div class="waterfall-label">${step.label}</div>
            <div class="waterfall-track">
              <div class="waterfall-bar ${type}" style="left:${left}%; width:${width}%"></div>
            </div>
            <div class="waterfall-value">${formatCurrency(step.cumulative)}</div>
          </div>
        `;
      })
      .join("");
  }

  function renderScenarioEngine() {
    renderScenarioPresets();
    renderScenarioControls();
    renderScenarioOutputs();
  }

  function renderScenarioOutputs() {
    const results = computeScenarioResults();
    const strongest = results[0];
    const weakest = results[results.length - 1];
    const averageScore = results.reduce((sum, item) => sum + item.score, 0) / results.length;
    const upsideProbability = clamp(Math.round(24 + (averageScore - 50) * 0.8), 12, 60);
    const downsideProbability = clamp(Math.round(24 + (50 - averageScore) * 0.65), 10, 55);
    const baseProbability = Math.max(18, 100 - upsideProbability - downsideProbability);

    document.getElementById("scenarioConclusion").innerHTML = `
      <div class="card-head">
        <p class="card-kicker">Current regime read</p>
        <span class="micro-note">${data.scenario.presets[state.scenarioPreset]?.label || "Custom scenario"}</span>
      </div>
      <div class="scenario-badge-row">
        <div class="scenario-badge">
          <strong>Faster rollout</strong>
          <span>${upsideProbability}%</span>
        </div>
        <div class="scenario-badge">
          <strong>Base path</strong>
          <span>${baseProbability}%</span>
        </div>
        <div class="scenario-badge">
          <strong>Delayed rollout</strong>
          <span>${downsideProbability}%</span>
        </div>
      </div>
      <p>
        Under the current regime, <strong>${strongest.symbol}</strong> is the cleanest beneficiary and <strong>${weakest.symbol}</strong> contributes the least. The sizing implication is simple: lean harder on the names that improve under commercial density and keep the slower shorts on tighter timing discipline.
      </p>
    `;

    document.getElementById("scenarioRankings").innerHTML = results
      .map(
        (item) => `
          <div class="ranking-row">
            <div class="ranking-top">
              <strong>${item.symbol}</strong>
              <span class="conviction-pill ${item.convictionClass}">${item.score} fit</span>
            </div>
            <p class="ranking-sub">${item.summary}</p>
            <div class="rank-bar" tabindex="0" data-graph-tooltip="${item.symbol}: ${item.score} fit. ${item.summary}">
              <div class="rank-fill" style="width:${item.score}%"></div>
            </div>
          </div>
        `
      )
      .join("");

    document.getElementById("scenarioDistribution").innerHTML = `
      <div class="distribution-stack">
        ${results
          .map(
            (item) => `
              <div class="distribution-row">
                <strong>${item.symbol}</strong>
                <div class="dual-bar" tabindex="0" data-graph-tooltip="${item.symbol}: upside ${formatSignedPercent(item.upside)}, downside ${formatSignedPercent(item.downside)}">
                  <div class="bar-half up"><span style="width:${(item.upside / 55) * 100}%"></span></div>
                  <div class="bar-half down"><span style="width:${(Math.abs(item.downside) / 24) * 100}%"></span></div>
                </div>
                <span>${formatSignedPercent(item.upside)} / ${formatSignedPercent(item.downside)}</span>
              </div>
            `
          )
          .join("")}
      </div>
    `;

    document.getElementById("scenarioConviction").innerHTML = `
      <div class="conviction-stack">
        <div class="detail-block">
          <h4>Positions helped most</h4>
          <p>${results.slice(0, 2).map((item) => item.symbol).join(" and ")} gain the most from this setup because the current input mix most directly improves their payoff architecture.</p>
        </div>
        <div class="detail-block">
          <h4>Positions that weaken</h4>
          <p>${results.slice(-2).map((item) => item.symbol).join(" and ")} carry the least leverage to the present assumptions and should be sized with more timing discipline.</p>
        </div>
        ${results
          .map(
            (item) => `
              <div class="conviction-row">
                <strong>${item.symbol}</strong>
                <div class="conviction-bar">
                  <div class="conviction-fill" style="width:${item.conviction}%"></div>
                </div>
                <span class="conviction-pill ${item.convictionClass}">${item.convictionLabel}</span>
              </div>
            `
          )
          .join("")}
      </div>
    `;
  }

  function renderScenarioPresets() {
    const container = document.getElementById("scenarioPresets");
    container.innerHTML = Object.entries(data.scenario.presets)
      .map(
        ([key, preset]) => `
          <button type="button" class="preset-pill ${state.scenarioPreset === key ? "active" : ""}" data-scenario-preset="${key}">
            ${preset.label}
          </button>
        `
      )
      .join("");

    container.querySelectorAll("[data-scenario-preset]").forEach((button) => {
      button.addEventListener("click", () => {
        const presetKey = button.dataset.scenarioPreset;
        state.scenarioPreset = presetKey;
        state.scenarioSliders = { ...data.scenario.presets[presetKey] };
        renderScenarioPresets();
        renderScenarioControls();
        renderScenarioOutputs();
      });
    });
  }

  function renderScenarioControls() {
    const container = document.getElementById("scenarioControls");
    container.innerHTML = sliderMeta
      .map(
        (slider) => `
          <div class="slider-control">
            <div class="slider-head">
              <p class="slider-label">${slider.label}</p>
              <span class="slider-value">${state.scenarioSliders[slider.key]} / 100</span>
            </div>
            <p>${slider.description}</p>
            <input type="range" min="0" max="100" step="1" value="${state.scenarioSliders[slider.key]}" data-scenario-slider="${slider.key}">
            <div class="slider-scale"><span>Lower</span><span>Higher</span></div>
          </div>
        `
      )
      .join("");

    container.querySelectorAll("[data-scenario-slider]").forEach((input) => {
      input.addEventListener("input", (event) => {
        state.scenarioPreset = "custom";
        const sliderKey = event.target.dataset.scenarioSlider;
        const nextValue = Number(event.target.value);
        state.scenarioSliders[sliderKey] = nextValue;

        const control = event.target.closest(".slider-control");
        const valueLabel = control?.querySelector(".slider-value");
        if (valueLabel) {
          valueLabel.textContent = `${nextValue} / 100`;
        }

        renderScenarioPresets();
        renderScenarioOutputs();
      });
    });
  }

  function computeScenarioResults() {
    return data.portfolio
      .map((position) => {
        const config = data.scenario.positions[position.key];
        let score = 50;

        sliderMeta.forEach((slider) => {
          const normalized = (state.scenarioSliders[slider.key] - 50) / 50;
          score += normalized * config.exposures[slider.key] * 100;
        });

        score = clamp(Math.round(score), 12, 96);
        const upside = clamp(Math.round(config.baseUpside + (score - 50) * 0.45), 4, 55);
        const downside = clamp(Math.round(config.baseDownside + (score - 50) * 0.2), -24, -3);
        const conviction = clamp(Math.round(config.baseConviction + (score - 50) * 0.72), 25, 95);
        const convictionLabel = conviction >= 78 ? "High" : conviction >= 58 ? "Medium" : "Low";

        return {
          key: position.key,
          symbol: position.symbol,
          score,
          upside,
          downside,
          conviction,
          convictionLabel,
          convictionClass: conviction >= 78 ? "high" : conviction >= 58 ? "medium" : "low",
          summary: buildScenarioSummary(position.key, score)
        };
      })
      .sort((a, b) => b.score - a.score);
  }

  function buildScenarioSummary(key, score) {
    if (key === "nvda") {
      return score >= 70
        ? "Commercial density is strong enough for autonomy compute to matter to the mix."
        : "The setup still leans mostly on core AI rather than a meaningful autonomy contribution.";
    }

    if (key === "uber") {
      return score >= 70
        ? "The platform leg gets easier to underwrite as partner supply clears local density."
        : "The marketplace still works, but the AV layer is not yet doing enough heavy lifting.";
    }

    if (key === "pgr") {
      return score >= 70
        ? "Claims improvement is large enough to start challenging the duration multiple."
        : "The short remains timing-sensitive because strong underwriting can still mask the structural issue.";
    }

    return score >= 70
      ? "Lower accident intensity starts to matter for long-run salvage expectations."
      : "The short remains slow because accident-linked supply can still look resilient in the near term.";
  }

  function renderRiskFramework() {
    renderRiskMatrix();
    renderRiskInsight();
    renderBasisRisk();
    renderKillSwitches();
  }

  function renderRiskMatrix() {
    const container = document.getElementById("riskMatrix");
    container.innerHTML = `
      <div class="risk-grid-head">
        <div>Factor</div>
        ${data.riskMatrix.columns.map((column) => `<div>${column.label}</div>`).join("")}
      </div>
      ${data.riskMatrix.rows
        .map(
          (row, rowIndex) => `
            <div class="risk-grid-row">
              <div>${row.factor}</div>
              ${data.riskMatrix.columns
                .map((column) => {
                  const active =
                    state.selectedRisk.row === rowIndex && state.selectedRisk.column === column.key ? "active" : "";
                  const entry = row.entries[column.key];
                  return `
                    <button type="button" class="risk-cell ${active}" data-risk-row="${rowIndex}" data-risk-column="${column.key}" style="${buildRiskCellStyle(entry.heat)}">
                      <strong>${heatLabel(entry.heat)}</strong>
                      <span>${entry.heat} / 5</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
          `
        )
        .join("")}
    `;

    container.querySelectorAll("[data-risk-row]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedRisk = {
          row: Number(button.dataset.riskRow),
          column: button.dataset.riskColumn
        };
        renderRiskMatrix();
        renderRiskInsight();
      });
    });
  }

  function renderRiskInsight() {
    const panel = document.getElementById("riskInsight");
    const row = data.riskMatrix.rows[state.selectedRisk.row];
    const column = data.riskMatrix.columns.find((item) => item.key === state.selectedRisk.column);
    const entry = row.entries[column.key];

    panel.innerHTML = `
      <div class="card-head">
        <p class="card-kicker">Selected exposure</p>
        <span class="conviction-pill ${entry.heat >= 4 ? "low" : entry.heat >= 3 ? "medium" : "high"}">${heatLabel(entry.heat)}</span>
      </div>
      <h3>${row.factor}: ${column.label}</h3>
      <p>${entry.note}</p>
      <div class="detail-grid">
        <div class="detail-block">
          <h4>Risk frame</h4>
          <p>${riskManagementText(entry.heat)}</p>
        </div>
        <div class="detail-block">
          <h4>What to monitor</h4>
          <p>${riskMonitorText(row.factor, column.key)}</p>
        </div>
      </div>
    `;
  }

  function renderBasisRisk() {
    document.getElementById("basisGrid").innerHTML = data.basisRisk
      .map(
        (item) => `
          <div class="card basis-card">
            <p class="card-kicker">Basis risk</p>
            <h3>${item.title}</h3>
            <p>${item.body}</p>
          </div>
        `
      )
      .join("");
  }

  function renderKillSwitches() {
    const container = document.getElementById("killSwitches");
    container.innerHTML = data.killSwitches
      .map(
        (item, index) => `
          <div class="kill-switch-item ${index === 0 ? "open" : ""}">
            <button type="button" class="kill-switch-toggle" data-kill-toggle="${index}">
              <strong>${item.title}</strong>
              <span class="micro-note">${index === 0 ? "open" : "review"}</span>
            </button>
            <div class="kill-switch-body">
              <div class="kill-switch-inner">
                <p>${item.summary}</p>
                <p><strong>Action:</strong> ${item.action}</p>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    container.querySelectorAll("[data-kill-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        button.closest(".kill-switch-item").classList.toggle("open");
      });
    });
  }

  function renderMarketTabs() {
    const container = document.getElementById("marketTabs");
    container.innerHTML = `
      <button type="button" class="tab-pill ${state.activeMarketTab === "ev" ? "active" : ""}" data-market-tab="ev">EV monitor</button>
      <button type="button" class="tab-pill ${state.activeMarketTab === "av" ? "active" : ""}" data-market-tab="av">AV monitor</button>
    `;

    container.querySelectorAll("[data-market-tab]").forEach((button) => {
      button.addEventListener("click", () => {
        state.activeMarketTab = button.dataset.marketTab;
        renderMarketTabs();
        renderMarket();
      });
    });
  }

  function renderMarket() {
    const metrics = state.activeMarketTab === "ev" ? data.market.ev.metrics : data.market.av.metrics;
    const trend = state.activeMarketTab === "ev" ? data.market.ev.trend : data.market.av.trend;
    const chartLabel = state.activeMarketTab === "ev" ? "Directional EV penetration trend" : "Tracked commercial hubs";

    document.getElementById("marketChartLabel").textContent = chartLabel;
    document.getElementById("marketMetrics").innerHTML = metrics
      .map(
        (metric) => `
          <div class="metric-card">
            <p class="metric-label">${metric.label}</p>
            <div class="metric-value">${metric.display || metric.value}</div>
            <p class="metric-note">${metric.note}</p>
          </div>
        `
      )
      .join("");

    document.getElementById("marketTrendChart").innerHTML = buildSparkline(
      trend.labels,
      trend.values,
      chartLabel,
      false
    );

    if (state.activeMarketTab === "ev") {
      renderEvMarketPanels();
    } else {
      renderAvMarketPanels();
    }

  }

  function renderEvMarketPanels() {
    document.getElementById("marketPanels").innerHTML = data.market.ev.cards
      .map(
        (item) => `
          <div class="card market-panel-card">
            <p class="card-kicker">EV intelligence</p>
            <h3>${item.title}</h3>
            <p>${item.body}</p>
          </div>
        `
      )
      .join("");

    document.getElementById("marketSidebar").innerHTML = `
      <div class="card-head">
        <p class="card-kicker">Book relevance</p>
        <span class="micro-note">Why EV context matters</span>
      </div>
      <div class="sidebar-block">
        <h4>What helps the book</h4>
        <p>Electrified fleets lower operating volatility, simplify maintenance, and make it easier for commercial AV programs to scale with better unit economics.</p>
      </div>
      <div class="sidebar-block">
        <h4>What it does not prove</h4>
        <p>EV scaling alone does not make the thesis work. It matters only because it lowers friction around the architecture AV fleets likely commercialize through.</p>
      </div>
      <div class="sidebar-block">
        <h4>Watchlist</h4>
        <div class="sidebar-list">
          <div class="sidebar-list-item">
            <strong>Charging density</strong>
            <span>Managed fleets need higher utilization and more predictable charging turnaround.</span>
          </div>
          <div class="sidebar-list-item">
            <strong>Battery cost curve</strong>
            <span>Cheaper packs improve the unit economics of high-mileage commercial fleets.</span>
          </div>
          <div class="sidebar-list-item">
            <strong>Fleet financing</strong>
            <span>Commercial fleet capex matters because autonomy monetizes through fleet density, not consumer novelty.</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderAvMarketPanels() {
    const operatorCards = data.market.av.operators
      .map(
        (item) => `
          <div class="card market-panel-card">
            <p class="card-kicker">${item.status}</p>
            <h3>${item.name}</h3>
            <p>${item.footprint}</p>
            <p style="margin-top:12px;">${item.implication}</p>
          </div>
        `
      )
      .join("");

    const regulatoryCards = data.market.av.regulatory
      .map(
        (item) => `
          <div class="card market-panel-card">
            <p class="card-kicker">${item.stance}</p>
            <h3>${item.region}</h3>
            <p>${item.detail}</p>
          </div>
        `
      )
      .join("");

    document.getElementById("marketPanels").innerHTML = operatorCards + regulatoryCards;

    const rolloutList = data.map.locations
      .filter((location) => location.stage !== "pilot")
      .sort((a, b) => b.avScore - a.avScore)
      .slice(0, 6)
      .map(
        (location) => `
          <div class="sidebar-list-item">
            <strong>${location.city}</strong>
            <span>${location.status} / ${location.operators.join(", ")}</span>
          </div>
        `
      )
      .join("");

    document.getElementById("marketSidebar").innerHTML = `
      <div class="card-head">
        <p class="card-kicker">Commercialization monitor</p>
        <span class="micro-note">Where rollout evidence sits today</span>
      </div>
      <div class="sidebar-block">
        <h4>Book read-through</h4>
        <p>NVDA and UBER need better commercialization density. PGR and CPRT need that density to start affecting claims and accident-linked activity, which is why timing still matters.</p>
      </div>
      <div class="sidebar-block">
        <h4>City rollout status</h4>
        <div class="sidebar-list">
          ${rolloutList}
        </div>
      </div>
      <div class="sidebar-block">
        <h4>Timing discipline</h4>
        <p>Permissive markets matter for near-term scale. Harder jurisdictions matter because they test whether the model survives outside a narrow launch set.</p>
      </div>
    `;
  }

  function renderMapControls() {
    const modeTabs = document.getElementById("mapModeTabs");
    modeTabs.innerHTML = mapModes
      .map(
        (mode) => `
          <button type="button" class="tab-pill ${state.mapMode === mode.key ? "active" : ""}" data-map-mode="${mode.key}">
            ${mode.label}
          </button>
        `
      )
      .join("");

    modeTabs.querySelectorAll("[data-map-mode]").forEach((button) => {
      button.addEventListener("click", () => {
        state.mapMode = button.dataset.mapMode;
        renderMapControls();
        renderMap();
      });
    });

    const operators = ["all"].concat(
      Array.from(
        new Set(
          data.map.locations.flatMap((location) => location.operators)
        )
      ).sort()
    );

    document.getElementById("mapFilters").innerHTML = `
      ${buildFilterSelect("Operator", "operator", operators, state.mapFilters.operator)}
      ${buildFilterSelect("EV relevance", "evRelevance", ["all", "very-high", "high", "medium"], state.mapFilters.evRelevance)}
      ${buildFilterSelect("Regulation", "regulation", ["all", "open", "structured"], state.mapFilters.regulation)}
      ${buildFilterSelect("Rollout", "stage", ["all", "commercial", "expansion", "pilot"], state.mapFilters.stage)}
      ${buildFilterSelect("Geography", "view", ["global", "us"], state.mapFilters.view)}
    `;

    document.querySelectorAll("[data-map-filter]").forEach((select) => {
      select.addEventListener("change", (event) => {
        state.mapFilters[event.target.dataset.mapFilter] = event.target.value;
        renderMap();
      });
    });
  }

  function renderMap() {
    renderMapBase();
    if (interactiveMap) {
      interactiveMap.invalidateSize();
    }

    const locations = getFilteredMapLocations();
    if (!locations.some((location) => location.id === state.selectedMapId)) {
      state.selectedMapId = locations[0]?.id || data.map.locations[0].id;
    }
    const corridors = getFilteredMapCorridors(locations);

    renderMapLegend();
    renderMapKpis(locations, corridors);
    if (mapOfflineMode) {
      renderOfflineMap(locations, corridors);
    } else {
      renderMapHalos();
      renderMapLinks(locations, corridors);
      renderMapMarkers(locations);
    }
    renderDispatchBoard(locations, corridors);
    renderMapSidebar(locations, corridors);
  }

  function renderMapBase() {
    const host = document.getElementById("mapOfflineSurface");
    if (host) {
      host.classList.remove("visible");
      host.innerHTML = "";
      if (mapOfflineMode) {
        host.classList.add("visible");
        return;
      }
    }

    if (!interactiveMap || !mapLayers) {
      return;
    }

    mapLayers.halos.clearLayers();
    mapLayers.links.clearLayers();
    mapLayers.markers.clearLayers();
  }

  function renderMapLegend() {
    const legendTitle = document.getElementById("mapLegendTitle");
    const legend = document.getElementById("mapLegend");

    const meta = {
      av: {
        title: "AV dispatch intensity",
        items: ["Commercial corridor", "Expansion build", "Pilot / watch"]
      },
      ev: {
        title: "Fleet readiness",
        items: ["High fleet fit", "Buildout path", "Lower readiness"]
      },
      regulation: {
        title: "Regulatory bottleneck",
        items: ["Low friction", "Manageable", "Constrained"]
      },
      portfolio: {
        title: "Portfolio relevance",
        items: ["High fit", "Watch", "Lower fit"]
      }
    }[state.mapMode];

    legendTitle.textContent = meta.title;
    legend.innerHTML = meta.items.map((item) => `<span class="legend-chip">${item}</span>`).join("");
  }

  function renderMapKpis(locations, corridors) {
    const container = document.getElementById("mapKpis");
    const commercialCount = locations.filter((location) => location.stage === "commercial").length;
    const averageDispatch = corridors.length
      ? Math.round(corridors.reduce((sum, corridor) => sum + corridor.intensity, 0) / corridors.length)
      : Math.round(locations.reduce((sum, location) => sum + computeDispatchIntensity(location), 0) / Math.max(locations.length, 1));
    const averageConstraint = Math.round(
      locations.reduce((sum, location) => sum + computeRegulatoryLimit(location), 0) / Math.max(locations.length, 1)
    );

    container.innerHTML = `
      <div class="map-kpi">
        <span class="map-kpi-label">Tracked hubs</span>
        <strong>${locations.length}</strong>
        <span class="map-kpi-note">Current filtered footprint</span>
      </div>
      <div class="map-kpi">
        <span class="map-kpi-label">Commercial hubs</span>
        <strong>${commercialCount}</strong>
        <span class="map-kpi-note">Cities with live paid service</span>
      </div>
      <div class="map-kpi">
        <span class="map-kpi-label">Dispatch intensity</span>
        <strong>${averageDispatch} / 100</strong>
        <span class="map-kpi-note">Weighted by corridor maturity</span>
      </div>
      <div class="map-kpi">
        <span class="map-kpi-label">Regulatory drag</span>
        <strong>${averageConstraint} / 100</strong>
        <span class="map-kpi-note">Higher means tighter launch limits</span>
      </div>
    `;
  }

  function renderMapHalos() {
    if (!interactiveMap || !mapLayers) {
      return;
    }

    data.map.clusters
      .filter((cluster) => state.mapFilters.view !== "us" || cluster.lon < -40)
      .forEach((cluster) => {
        const score = getClusterModeScore(cluster);
        const color = getClusterModeColor(cluster);
        const opacity = 0.07 + score / 1700;
        const radius = 130000 + ((cluster.radiusX + cluster.radiusY) / 2) * 17500;

        L.circle([cluster.lat, cluster.lon], {
          pane: "haloPane",
          radius,
          stroke: false,
          fillColor: color,
          fillOpacity: Math.min(opacity, 0.16)
        }).addTo(mapLayers.halos);

        L.marker([cluster.lat, cluster.lon], {
          pane: "labelPane",
          interactive: false,
          icon: L.divIcon({
            className: "region-label",
            html: `<span>${cluster.label}</span>`,
            iconSize: [140, 18],
            iconAnchor: [70, -10]
          })
        }).addTo(mapLayers.halos);
      });
  }

  function renderMapLinks(locations, corridors) {
    if (!interactiveMap || !mapLayers) {
      return;
    }

    const markersById = Object.fromEntries(locations.map((location) => [location.id, location]));

    corridors.forEach((corridor) => {
      const from = markersById[corridor.from];
      const to = markersById[corridor.to];

      if (!from || !to) {
        return;
      }

      const selected = corridor.from === state.selectedMapId || corridor.to === state.selectedMapId;
      const color = getCorridorColor(corridor);

      L.polyline(
        [
          [from.lat, from.lon],
          [to.lat, to.lon]
        ],
        {
          pane: "linkPane",
          color,
          weight: selected ? 3.8 : 2 + corridor.intensity / 42,
          opacity: selected ? 0.92 : 0.34,
          dashArray: corridor.stage === "pilot" ? "2 8" : corridor.stage === "expansion" ? "6 8" : null,
          lineCap: "round"
        }
      )
        .bindTooltip(`${from.city} to ${to.city} · ${corridor.operator} · ${corridor.intensity}/100`, {
          direction: "top",
          opacity: 0.92,
          className: "map-tooltip"
        })
        .addTo(mapLayers.links);
    });
  }

  function renderMapMarkers(locations) {
    if (!interactiveMap || !mapLayers) {
      return;
    }

    locations.forEach((location) => {
        const score = getMapModeScore(location);
        const radius = 6 + score / 18;
        const color = getMapModeColor(location);
        const selected = location.id === state.selectedMapId;
        const connected = data.map.corridors.some(
          (corridor) => corridor.from === location.id || corridor.to === location.id
        );
        const showLabel = selected || score >= 88 || (connected && score >= 78);

        L.circleMarker([location.lat, location.lon], {
          pane: "markerPane",
          radius: radius + 10,
          stroke: false,
          fillColor: color,
          fillOpacity: selected ? 0.16 : 0.08,
          interactive: false
        }).addTo(mapLayers.markers);

        L.circleMarker([location.lat, location.lon], {
          pane: "markerPane",
          radius,
          color: selected ? "#f8fbff" : "rgba(5, 9, 15, 0.9)",
          weight: selected ? 2.2 : 1.6,
          fillColor: color,
          fillOpacity: 0.98
        })
          .bindTooltip(`${location.city} · ${location.status}`, {
            direction: "top",
            opacity: 0.92,
            className: "map-tooltip"
          })
          .on("click", () => {
            state.selectedMapId = location.id;
            renderMap();
          })
          .addTo(mapLayers.markers);

        if (showLabel) {
          L.marker([location.lat, location.lon], {
            pane: "labelPane",
            interactive: false,
            icon: L.divIcon({
              className: `city-label ${selected ? "selected" : ""}`,
              html: `<span>${location.city}</span>`,
              iconSize: [140, 18],
              iconAnchor: [-10, 10]
            })
          }).addTo(mapLayers.markers);
        }
      });

    fitMapToLocations(locations);
  }

  function initInteractiveMap() {
    if (!window.L) {
      enableOfflineMap();
      return;
    }

    interactiveMap = L.map("worldMap", {
      worldCopyJump: true,
      zoomControl: false,
      attributionControl: false,
      minZoom: 2,
      maxZoom: 8
    });

    interactiveMap.setView([24, 12], 2);

    L.control
      .zoom({
        position: "topright"
      })
      .addTo(interactiveMap);

    const tileLayer = L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      subdomains: "abcd",
      maxZoom: 19
    }).addTo(interactiveMap);

    let tileSeen = false;
    tileLayer.on("tileload", () => {
      tileSeen = true;
    });
    tileLayer.on("tileerror", () => {
      if (!tileSeen) {
        enableOfflineMap();
      }
    });
    window.setTimeout(() => {
      if (!tileSeen) {
        enableOfflineMap();
      }
    }, 1800);

    interactiveMap.createPane("haloPane");
    interactiveMap.createPane("linkPane");
    interactiveMap.createPane("markerPane");
    interactiveMap.createPane("labelPane");

    interactiveMap.getPane("haloPane").style.zIndex = 410;
    interactiveMap.getPane("linkPane").style.zIndex = 430;
    interactiveMap.getPane("markerPane").style.zIndex = 460;
    interactiveMap.getPane("labelPane").style.zIndex = 480;
    interactiveMap.getPane("labelPane").style.pointerEvents = "none";

    mapLayers = {
      halos: L.layerGroup().addTo(interactiveMap),
      links: L.layerGroup().addTo(interactiveMap),
      markers: L.layerGroup().addTo(interactiveMap)
    };

    window.addEventListener("resize", () => {
      if (interactiveMap) {
        interactiveMap.invalidateSize();
      }
    });
  }

  function enableOfflineMap() {
    mapOfflineMode = true;
    if (interactiveMap) {
      interactiveMap.remove();
      interactiveMap = null;
      mapLayers = null;
    }
    const host = document.getElementById("mapOfflineSurface");
    if (host) {
      host.classList.add("visible");
    }
  }

  function renderOfflineMap(locations, corridors) {
    const host = document.getElementById("mapOfflineSurface");
    if (!host) {
      return;
    }

    host.classList.add("visible");
    const locationById = Object.fromEntries(locations.map((location) => [location.id, location]));

    host.innerHTML = `
      <svg class="offline-map-svg" viewBox="0 0 1000 520" aria-hidden="true">
        <g class="offline-grid">
          ${buildOfflineGrid()}
        </g>
        <g class="offline-land">
          ${offlineContinents.map((path) => `<path d="${path}"></path>`).join("")}
        </g>
        <g class="offline-links">
          ${corridors
            .map((corridor) => {
              const from = locationById[corridor.from];
              const to = locationById[corridor.to];
              if (!from || !to) {
                return "";
              }
              const start = projectOfflinePoint(from.lat, from.lon);
              const end = projectOfflinePoint(to.lat, to.lon);
              const selected = corridor.from === state.selectedMapId || corridor.to === state.selectedMapId;
              return `<path class="offline-link ${selected ? "selected" : ""}" stroke="${getCorridorColor(corridor)}" d="${buildOfflineArc(start, end)}"></path>`;
            })
            .join("")}
        </g>
        <g class="offline-markers">
          ${locations
            .map((location) => {
              const point = projectOfflinePoint(location.lat, location.lon);
              const score = getMapModeScore(location);
              const selected = location.id === state.selectedMapId;
              const radius = 5 + score / 18;
              return `
                <g class="offline-marker ${selected ? "selected" : ""}" data-map-id="${location.id}" transform="translate(${point.x.toFixed(1)}, ${point.y.toFixed(1)})">
                  <circle class="offline-marker-halo" r="${radius + 9}" fill="${getMapModeColor(location)}"></circle>
                  <circle class="offline-marker-core" r="${radius}" fill="${getMapModeColor(location)}"></circle>
                  <text class="offline-marker-label" x="${radius + 8}" y="4">${location.city}</text>
                </g>
              `;
            })
            .join("")}
        </g>
      </svg>
      <div class="map-fallback-note">Offline surface active: basemap tiles unavailable, but deployment geometry remains live.</div>
    `;

    host.querySelectorAll("[data-map-id]").forEach((node) => {
      node.addEventListener("click", () => {
        state.selectedMapId = node.dataset.mapId;
        renderMap();
      });
    });
  }

  function buildOfflineGrid() {
    let markup = "";
    for (let x = 0; x <= 1000; x += 100) {
      markup += `<line x1="${x}" y1="0" x2="${x}" y2="520"></line>`;
    }
    for (let y = 0; y <= 520; y += 74) {
      markup += `<line x1="0" y1="${y}" x2="1000" y2="${y}"></line>`;
    }
    return markup;
  }

  function projectOfflinePoint(lat, lon) {
    const width = 1000;
    const height = 520;
    return {
      x: ((lon + 180) / 360) * width,
      y: ((80 - lat) / 135) * height
    };
  }

  function buildOfflineArc(start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const cx = start.x + dx / 2;
    const cy = Math.min(start.y, end.y) - Math.max(28, Math.abs(dx) * 0.08) - Math.abs(dy) * 0.12;
    return `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
  }

  function fitMapToLocations(locations) {
    if (!interactiveMap || !locations.length) {
      return;
    }

    if (state.mapFilters.view === "us") {
      interactiveMap.flyToBounds(
        [
          [24, -126],
          [49, -66]
        ],
        { padding: [28, 28], duration: 0.45 }
      );
      return;
    }

    if (locations.length === 1) {
      interactiveMap.flyTo([locations[0].lat, locations[0].lon], 6, { duration: 0.45 });
      return;
    }

    interactiveMap.flyToBounds(
      L.latLngBounds(locations.map((location) => [location.lat, location.lon])),
      { padding: [42, 42], maxZoom: 4, duration: 0.45 }
    );
  }

  function renderDispatchBoard(locations, corridors) {
    const container = document.getElementById("dispatchBoard");
    const locationById = Object.fromEntries(data.map.locations.map((location) => [location.id, location]));
    const topCorridors = corridors.slice().sort((a, b) => b.intensity - a.intensity).slice(0, 4);
    const bottlenecks = locations
      .slice()
      .sort((a, b) => computeRegulatoryLimit(b) - computeRegulatoryLimit(a))
      .slice(0, 3);

    container.innerHTML = `
      <div class="dispatch-panel">
        <div class="dispatch-head">
          <p class="card-kicker">Dispatch corridors</p>
          <span class="micro-note">Highest-value linked hubs</span>
        </div>
        <div class="dispatch-list">
          ${
            topCorridors.length
              ? topCorridors
                  .map((corridor) => {
                    const from = locationById[corridor.from];
                    const to = locationById[corridor.to];
                    return `
                      <button type="button" class="dispatch-row" data-map-id="${corridor.from}">
                        <div>
                          <strong>${from.city} to ${to.city}</strong>
                          <span>${corridor.operator} / ${titleize(corridor.stage)} / gate ${corridor.regulatoryGate}</span>
                        </div>
                        <span class="dispatch-score">${corridor.intensity}</span>
                      </button>
                    `;
                  })
                  .join("")
              : `<div class="dispatch-row"><div><strong>No active linked corridor</strong><span>The current filter set is isolating single markets rather than a connected rollout chain.</span></div></div>`
          }
        </div>
      </div>
      <div class="dispatch-panel">
        <div class="dispatch-head">
          <p class="card-kicker">Constraint watch</p>
          <span class="micro-note">Markets where regulation still dominates</span>
        </div>
        <div class="dispatch-list">
          ${bottlenecks
            .map(
              (location) => `
                <button type="button" class="dispatch-row" data-map-id="${location.id}">
                  <div>
                    <strong>${location.city}</strong>
                    <span>${location.status} / launch limit ${computeRegulatoryLimit(location)} / 100</span>
                  </div>
                  <span class="dispatch-score">${computeRegulatoryLimit(location)}</span>
                </button>
              `
            )
            .join("")}
        </div>
      </div>
    `;

    container.querySelectorAll("[data-map-id]").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedMapId = button.dataset.mapId;
        renderMap();
      });
    });
  }

  function renderMapSidebar(locations, corridors) {
    const sidebar = document.getElementById("mapSidebar");
    const location =
      locations.find((entry) => entry.id === state.selectedMapId) ||
      data.map.locations.find((entry) => entry.id === state.selectedMapId);

    if (!location) {
      sidebar.innerHTML = `
        <div class="map-side-top">
          <p class="card-kicker">No cities match the current filter set</p>
          <h3>Adjust the controls</h3>
          <p>Try a broader operator, rollout, or geography filter to restore the monitored deployment footprint.</p>
        </div>
      `;
      return;
    }

    const dispatchIntensity = computeDispatchIntensity(location);
    const fleetReadiness = computeFleetReadiness(location);
    const regulatoryLimit = computeRegulatoryLimit(location);
    const linkedCorridors = corridors.filter(
      (corridor) => corridor.from === location.id || corridor.to === location.id
    );

    sidebar.innerHTML = `
      <div class="map-side-top">
        <p class="card-kicker">Selected city / region</p>
        <h3>${location.city}</h3>
        <p>${location.region}</p>
        <div class="status-line">
          <span class="status-chip">${location.status}</span>
          <span class="status-chip">${location.regulation}</span>
          <span class="status-chip">${location.geography === "us" ? "U.S. view" : "Global view"}</span>
        </div>
      </div>
      <div class="map-mini-metrics">
        <div class="mini-metric">
          <span>Dispatch intensity</span>
          <strong>${dispatchIntensity} / 100</strong>
        </div>
        <div class="mini-metric">
          <span>Fleet readiness</span>
          <strong>${fleetReadiness} / 100</strong>
        </div>
        <div class="mini-metric">
          <span>Regulatory limit</span>
          <strong>${regulatoryLimit} / 100</strong>
        </div>
      </div>
      <div class="map-side-block">
        <h4>Operators active</h4>
        <p>${location.operators.join(", ")}</p>
      </div>
      <div class="map-side-block">
        <h4>Dispatch read</h4>
        <p>${buildDispatchRead(location, dispatchIntensity, regulatoryLimit)}</p>
      </div>
      <div class="map-side-block">
        <h4>Why it matters to the thesis</h4>
        <p>${location.why}</p>
      </div>
      <div class="map-side-block">
        <h4>Linked corridors</h4>
        <div class="sidebar-list">
          ${
            linkedCorridors.length
              ? linkedCorridors
                  .map((corridor) => {
                    const otherId = corridor.from === location.id ? corridor.to : corridor.from;
                    const other = data.map.locations.find((entry) => entry.id === otherId);
                    return `
                      <div class="sidebar-list-item">
                        <strong>${other.city}</strong>
                        <span>${corridor.operator} / ${titleize(corridor.stage)} / gate ${corridor.regulatoryGate}</span>
                      </div>
                    `;
                  })
                  .join("")
              : `<div class="sidebar-list-item"><strong>No linked corridor</strong><span>This market is still more observational than networked today.</span></div>`
          }
        </div>
      </div>
      <div class="map-side-block">
        <h4>Book read-through</h4>
        <p>${buildLocationBookRead(location)}</p>
      </div>
      <div class="map-side-block">
        <h4>Relevance to NVDA / UBER / PGR / CPRT</h4>
        <div class="relevance-grid">
          ${Object.entries(location.relevance)
            .map(
              ([symbol, value]) => `
                <div class="relevance-row">
                  <strong>${symbol.toUpperCase()}</strong>
                  <div class="relevance-bar"><span style="width:${scoreRelevance(value)}%"></span></div>
                  <span>${value}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </div>
      <div class="map-side-block">
        <h4>Analyst note</h4>
        <p>${location.note}</p>
      </div>
    `;
  }

  function getFilteredMapLocations() {
    return data.map.locations.filter((location) => {
      if (state.mapFilters.operator !== "all" && !location.operators.includes(state.mapFilters.operator)) {
        return false;
      }

      if (state.mapFilters.evRelevance !== "all" && location.evRelevance !== state.mapFilters.evRelevance) {
        return false;
      }

      if (state.mapFilters.regulation !== "all" && location.regulation !== state.mapFilters.regulation) {
        return false;
      }

      if (state.mapFilters.stage !== "all" && location.stage !== state.mapFilters.stage) {
        return false;
      }

      if (state.mapFilters.view === "us" && location.geography !== "us") {
        return false;
      }

      return true;
    });
  }

  function getFilteredMapCorridors(locations) {
    const activeIds = new Set(locations.map((location) => location.id));

    return data.map.corridors.filter((corridor) => {
      if (!activeIds.has(corridor.from) || !activeIds.has(corridor.to)) {
        return false;
      }

      if (state.mapFilters.operator !== "all" && corridor.operator !== state.mapFilters.operator) {
        return false;
      }

      if (state.mapFilters.stage !== "all" && corridor.stage !== state.mapFilters.stage) {
        return false;
      }

      return true;
    });
  }

  function renderEvidence() {
    const container = document.getElementById("evidenceGrid");
    container.innerHTML = data.evidence
      .map(
        (item, index) => `
          <div class="card evidence-card ${index === 0 ? "open" : ""}">
            <button type="button" class="evidence-toggle" data-evidence-toggle="${index}">
              <div class="evidence-head">
                <div>
                  <p class="card-kicker">Dataset</p>
                  <h3>${item.title}</h3>
                </div>
                <span class="signal-chip ${item.signal.toLowerCase()}">${item.signal}</span>
              </div>
              <div class="evidence-meta">
                <span class="tag-pill">Informs: ${item.informs}</span>
                <span class="tag-pill">${item.source}</span>
                <span class="tag-pill">As of ${item.asOf}</span>
              </div>
            </button>
            <div class="evidence-body">
              <div class="evidence-inner">
                <p><strong>What it is:</strong> ${item.what}</p>
                <p><strong>Why it matters:</strong> ${item.why}</p>
                <p><strong>Current read:</strong> ${item.takeaway}</p>
                <p><strong>What could weaken it:</strong> ${item.risk}</p>
              </div>
            </div>
          </div>
        `
      )
      .join("");

    container.querySelectorAll("[data-evidence-toggle]").forEach((button) => {
      button.addEventListener("click", () => {
        button.closest(".evidence-card").classList.toggle("open");
      });
    });
  }

  function renderConclusion() {
    document.getElementById("conclusionText").textContent = data.conclusion;
  }

  function buildSparkline(labels, values, title, currency) {
    const width = 760;
    const height = 220;
    const padding = { top: 18, right: 14, bottom: 26, left: 12 };
    const min = Math.min(...values);
    const max = Math.max(...values);
    const range = max - min || 1;
    const innerWidth = width - padding.left - padding.right;
    const innerHeight = height - padding.top - padding.bottom;

    const points = values.map((value, index) => {
      const x = padding.left + (index / (values.length - 1 || 1)) * innerWidth;
      const y = padding.top + ((max - value) / range) * innerHeight;
      return { x, y, value, label: labels[index] };
    });

    const path = points.map((point, index) => `${index === 0 ? "M" : "L"}${point.x},${point.y}`).join(" ");
    const area = `${path} L ${points[points.length - 1].x},${height - padding.bottom} L ${points[0].x},${height - padding.bottom} Z`;
    const gridLines = [0.2, 0.5, 0.8]
      .map((ratio) => {
        const y = padding.top + ratio * innerHeight;
        return `<line class="sparkline-axis" x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}"></line>`;
      })
      .join("");

    return `
      <div class="sparkline-wrap" aria-label="${title}">
        <svg class="sparkline-svg" viewBox="0 0 ${width} ${height}">
          ${gridLines}
          <path class="sparkline-fill" d="${area}"></path>
          <path class="sparkline-line" d="${path}"></path>
          ${points
            .map(
              (point) => `
                <circle class="sparkline-hit" cx="${point.x}" cy="${point.y}" r="13" tabindex="0" data-graph-tooltip="${point.label}: ${currency ? formatCurrency(point.value) : formatCompactNumber(point.value)}"></circle>
                <circle class="sparkline-dot" cx="${point.x}" cy="${point.y}" r="4"></circle>
              `
            )
            .join("")}
          <text x="${points[points.length - 1].x - 6}" y="${points[points.length - 1].y - 12}" fill="#edf4ff" font-size="12" text-anchor="end">
            ${currency ? formatCurrency(values[values.length - 1]) : formatCompactNumber(values[values.length - 1])}
          </text>
        </svg>
        <div class="sparkline-labels">
          ${labels.map((label) => `<span>${label}</span>`).join("")}
        </div>
      </div>
    `;
  }

  function buildRiskCellStyle(heat) {
    if (heat >= 5) {
      return "background: rgba(255, 115, 115, 0.14); color: #ffffff;";
    }
    if (heat === 4) {
      return "background: rgba(255, 181, 82, 0.13); color: #ffffff;";
    }
    if (heat === 3) {
      return "background: rgba(127, 125, 245, 0.12); color: #ffffff;";
    }
    return "background: rgba(41, 210, 255, 0.10); color: #ffffff;";
  }

  function buildSensitivityTooltip(item, rowLabel, columnIndex, value, currentPrice) {
    const columnLabel = item.sensitivity.columns[columnIndex];
    const returnValue = computePositionReturn(item.direction, currentPrice, value);
    return `${rowLabel} / ${columnLabel}: ${formatCurrency(value)} fair value, ${formatSignedPercent(returnValue)} vs current`;
  }

  function initGraphTooltips() {
    const tooltip = document.createElement("div");
    tooltip.className = "graph-tooltip";
    document.body.appendChild(tooltip);

    const showTooltip = (target, clientX, clientY) => {
      const text = target.getAttribute("data-graph-tooltip");
      if (!text) {
        return;
      }

      tooltip.textContent = text;
      tooltip.classList.add("visible");
      const offset = 16;
      const rect = tooltip.getBoundingClientRect();
      const left = Math.min(clientX + offset, window.innerWidth - rect.width - 14);
      const top = Math.max(clientY - rect.height - offset, 14);
      tooltip.style.left = `${left}px`;
      tooltip.style.top = `${top}px`;
    };

    const hideTooltip = () => {
      tooltip.classList.remove("visible");
    };

    document.addEventListener("mousemove", (event) => {
      const target = event.target.closest("[data-graph-tooltip]");
      if (!target) {
        hideTooltip();
        return;
      }
      showTooltip(target, event.clientX, event.clientY);
    });

    document.addEventListener("mouseover", (event) => {
      const target = event.target.closest("[data-graph-tooltip]");
      if (!target) {
        return;
      }
      showTooltip(target, event.clientX, event.clientY);
    });

    document.addEventListener("mouseout", (event) => {
      if (!event.target.closest("[data-graph-tooltip]")) {
        return;
      }
      hideTooltip();
    });

    document.addEventListener("focusin", (event) => {
      const target = event.target.closest("[data-graph-tooltip]");
      if (!target) {
        return;
      }
      const rect = target.getBoundingClientRect();
      showTooltip(target, rect.left + rect.width / 2, rect.top);
    });

    document.addEventListener("focusout", (event) => {
      if (event.target.closest("[data-graph-tooltip]")) {
        hideTooltip();
      }
    });
  }

  function buildSensitivityCellStyle(value, direction, currentPrice) {
    const favorable = direction === "long" ? value >= currentPrice : value <= currentPrice;
    const distance = Math.abs((value - currentPrice) / currentPrice);

    if (favorable) {
      if (distance >= 0.2) {
        return "background: rgba(41, 210, 255, 0.22); color: #edf4ff;";
      }
      if (distance >= 0.1) {
        return "background: rgba(41, 210, 255, 0.14); color: #edf4ff;";
      }
      return "background: rgba(255, 181, 82, 0.10); color: #edf4ff;";
    }

    if (distance >= 0.15) {
      return "background: rgba(255, 115, 115, 0.18); color: #edf4ff;";
    }

    return "background: rgba(255, 181, 82, 0.1); color: #edf4ff;";
  }

  function buildFilterSelect(label, key, options, selectedValue) {
    return `
      <label class="price-input">
        <span>${label}</span>
        <select class="filter-select" data-map-filter="${key}">
          ${options
            .map((option) => {
              const optionValue = option;
              const optionLabel = optionValue === "all" ? "All" : optionValue === "us" ? "U.S." : titleize(optionValue.replace(/-/g, " "));
              return `<option value="${optionValue}" ${optionValue === selectedValue ? "selected" : ""}>${optionLabel}</option>`;
            })
            .join("")}
        </select>
      </label>
    `;
  }

  function computePositionReturn(direction, currentPrice, targetPrice) {
    if (direction === "long") {
      return ((targetPrice - currentPrice) / currentPrice) * 100;
    }

    return ((currentPrice - targetPrice) / currentPrice) * 100;
  }

  function getMapModeScore(location) {
    if (state.mapMode === "av") return computeDispatchIntensity(location);
    if (state.mapMode === "ev") return computeFleetReadiness(location);
    if (state.mapMode === "regulation") return computeRegulatoryLimit(location);
    return location.portfolioScore;
  }

  function getMapModeColor(location) {
    if (state.mapMode === "av") {
      if (location.stage === "commercial") return "#29d2ff";
      if (location.stage === "expansion") return "#ffb552";
      return "#8f84ff";
    }

    if (state.mapMode === "ev") {
      const readiness = computeFleetReadiness(location);
      if (readiness >= 85) return "#29d2ff";
      if (readiness >= 70) return "#ffb552";
      return "#8f84ff";
    }

    if (state.mapMode === "regulation") {
      const limit = computeRegulatoryLimit(location);
      if (limit <= 28) return "#29d2ff";
      if (limit <= 52) return "#ffb552";
      return "#ff7373";
    }

    if (location.portfolioScore >= 84) return "#29d2ff";
    if (location.portfolioScore >= 70) return "#ffb552";
    return "#ff7373";
  }

  function getCorridorColor(corridor) {
    if (state.mapMode === "regulation") {
      if (corridor.regulatoryGate === "Low") return "#29d2ff";
      if (corridor.regulatoryGate === "Medium") return "#ffb552";
      return "#ff7373";
    }

    if (state.mapMode === "ev") {
      if (corridor.intensity >= 80) return "#29d2ff";
      if (corridor.intensity >= 58) return "#ffb552";
      return "#8f84ff";
    }

    if (state.mapMode === "portfolio") {
      if (corridor.intensity >= 82) return "#29d2ff";
      if (corridor.intensity >= 60) return "#ffb552";
      return "#ff7373";
    }

    if (corridor.stage === "commercial") return "#29d2ff";
    if (corridor.stage === "expansion") return "#ffb552";
    return "#8f84ff";
  }

  function getClusterModeScore(cluster) {
    if (state.mapMode === "av") return cluster.av;
    if (state.mapMode === "ev") return cluster.ev;
    if (state.mapMode === "regulation") return cluster.regulation;
    return cluster.portfolio;
  }

  function getClusterModeColor(cluster) {
    const score = getClusterModeScore(cluster);
    if (state.mapMode === "regulation") {
      if (score >= 82) return "#ff7373";
      if (score >= 70) return "#ffb552";
      return "#29d2ff";
    }

    if (score >= 84) return "#29d2ff";
    if (score >= 70) return "#ffb552";
    return "#8f84ff";
  }

  function computeDispatchIntensity(location) {
    const stageBoost = location.stage === "commercial" ? 10 : location.stage === "expansion" ? 3 : -8;
    return clamp(Math.round(location.avScore * 0.82 + stageBoost), 18, 98);
  }

  function computeFleetReadiness(location) {
    return clamp(Math.round(location.evScore * 0.58 + location.avScore * 0.42), 20, 98);
  }

  function computeRegulatoryLimit(location) {
    const stagePenalty = location.stage === "pilot" ? 14 : location.stage === "expansion" ? 6 : 0;
    return clamp(Math.round(100 - location.regulationScore + stagePenalty), 10, 96);
  }

  function buildDispatchRead(location, dispatchIntensity, regulatoryLimit) {
    if (dispatchIntensity >= 84 && regulatoryLimit <= 30) {
      return `${location.city} is already investable as dispatch evidence: volume looks real enough to watch, and regulation is not the main gating item.`;
    }

    if (dispatchIntensity >= 72) {
      return `${location.city} is a scaling market rather than a proof-of-concept market. The main question is whether regulation and fleet density keep improving together.`;
    }

    if (regulatoryLimit >= 48) {
      return `${location.city} is still more constrained by permits, operating scope, or rollout structure than by pure demand. It matters for timing, not yet for hard earnings read-through.`;
    }

    return `${location.city} remains a watchlist market. It is directionally useful, but still needs stronger dispatch density before it changes the book.`;
  }

  function scoreRelevance(value) {
    if (value === "High") return 92;
    if (value === "Medium") return 66;
    return 38;
  }

  function buildLocationBookRead(location) {
    const relevance = location.relevance;
    const longHeavy = relevance.nvda === "High" || relevance.uber === "High";
    const shortTiming = relevance.pgr !== "Low" || relevance.cprt !== "Low";

    if (longHeavy && shortTiming) {
      return "This city matters to both sides of the book: it helps test whether commercialization is real enough to support the longs and eventually pressure the downstream shorts.";
    }

    if (longHeavy) {
      return "This is mainly a long-book datapoint. The key question is whether rollout quality is strong enough to support compute demand or platform capture.";
    }

    if (shortTiming) {
      return "This is more useful for timing the shorts than proving the longs. The question is whether safer managed miles are becoming visible enough to matter downstream.";
    }

    return "This is a supporting geography rather than a direct P&L driver. It matters mostly for portability, policy direction, or integration quality.";
  }

  function riskManagementText(heat) {
    if (heat >= 5) {
      return "Treat as a central risk factor. Sizing, pacing, and validation cadence should be set around this exposure, not around headline comfort.";
    }
    if (heat === 4) {
      return "Material exposure. The thesis can still work, but only if evidence keeps improving faster than the risk widens.";
    }
    if (heat === 3) {
      return "Balanced exposure. Important to monitor, but not the primary reason the position wins or loses.";
    }
    return "Lower-order exposure. Worth tracking, but not the main driver of payoff.";
  }

  function riskMonitorText(factor, symbol) {
    const factorKey = factor.toLowerCase();
    if (factorKey.includes("regulatory")) {
      return "Track launch permits, city coverage, incident response, and whether pilot approvals convert into commercial density.";
    }
    if (factorKey.includes("accident")) {
      return "Monitor claims frequency, insurer commentary, and whether fleet safety evidence is actually improving versus human baselines.";
    }
    if (factorKey.includes("compute")) {
      return symbol === "nvda"
        ? "Watch edge compute content, DRIVE wins, and whether fleet inference demand stays compute-rich."
        : "Watch whether cheaper compute accelerates rollout enough to matter for the name.";
    }
    return "Monitor whether the factor is changing the security-specific payoff or merely moving with market noise.";
  }

  function initRevealObserver() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    document.querySelectorAll(".reveal").forEach((section) => observer.observe(section));
  }

  function initSectionObserver() {
    const sections = document.querySelectorAll("main section[id]");
    const links = Array.from(document.querySelectorAll(".nav-link"));
    const linkById = Object.fromEntries(links.map((link) => [link.getAttribute("href").slice(1), link]));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            links.forEach((link) => link.classList.remove("active"));
            const link = linkById[entry.target.id];
            if (link) {
              link.classList.add("active");
            }
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  function formatCurrency(value) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(value);
  }

  function formatSignedPercent(value) {
    const rounded = Math.round(value * 10) / 10;
    return `${rounded > 0 ? "+" : ""}${rounded}%`;
  }

  function formatSignedCurrency(value) {
    return `${value > 0 ? "+" : ""}${formatCurrency(value)}`;
  }

  function formatCompactNumber(value) {
    return new Intl.NumberFormat("en-US", {
      notation: "compact",
      maximumFractionDigits: 1
    }).format(value);
  }

  function heatLabel(value) {
    if (value >= 5) return "Critical";
    if (value === 4) return "High";
    if (value === 3) return "Moderate";
    if (value === 2) return "Contained";
    return "Low";
  }

  function scrollToSection(id) {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function capitalize(value) {
    return value.charAt(0).toUpperCase() + value.slice(1);
  }

  function titleize(value) {
    return value
      .split(" ")
      .map((word) => capitalize(word))
      .join(" ");
  }
})();
