window.dashboardData = {
  meta: {
    title: "From Owned Miles to Operated Miles",
    subtitle: "A PM dashboard on how AV/EV commercialization could reprice compute, platforms, insurers, and accident-linked activity",
    researchDate: "Research frame: March 2026",
    thesis:
      "If a larger share of miles is routed through autonomous fleets rather than privately owned vehicles, economics should move away from personal auto and accident-linked activity toward compute, utilization, and commercial fleet orchestration.",
    migration:
      "The question is not full autonomy overnight. The question is whether partial commercialization is enough to shift who captures the value of each mile.",
    whyItMatters:
      "Once the mile is managed rather than owned, utilization, compute intensity, and liability structure matter more than unit sales.",
    heroMetrics: [
      {
        label: "Commercial proof",
        display: "250k+ paid rides / week",
        asOf: "Waymo blog, May 5 2025",
        read: "Paid AV demand is real enough to monitor as a commercial signal, not just a technology demo."
      },
      {
        label: "Safety signal",
        display: "92% fewer bodily injury claims",
        asOf: "Waymo + Swiss Re, Dec 19 2024",
        read: "Safety improvement is the bridge from thematic enthusiasm to real pressure on the downstream short book."
      },
      {
        label: "Compute signal",
        display: "$592M quarterly auto revenue",
        asOf: "NVIDIA Q3 FY2026, Nov 19 2025",
        read: "The auto line is still small versus data center, but it is no longer a purely conceptual optionality bucket."
      },
      {
        label: "Platform signal",
        display: "Uber / Waymo rollout active",
        asOf: "Uber IR, Sept 13 2024; launch path live in 2025-26",
        read: "The Uber case is increasingly about commercialization mechanics, not just ride-share margin."
      }
    ],
    flow: {
      from: [
        "Private human-driven miles",
        "Personal auto insurance",
        "Accident-linked ecosystems"
      ],
      to: [
        "AV compute",
        "Commercialization platforms",
        "Fleet liability / specialty insurance",
        "Operated miles"
      ]
    }
  },
  portfolio: [
    {
      key: "nvda",
      symbol: "NVDA",
      name: "NVIDIA",
      direction: "Long",
      role: "Core infrastructure winner",
      conviction: 9,
      horizon: "24-36m",
      marketExpectation:
        "Mostly valued as a data-center AI compounder; auto is still treated as small and optional.",
      ourView:
        "Auto and robotics can become a mix-relevant edge franchise sooner than the market is underwriting.",
      mispriced:
        "Edge inference demand, AV compute content per vehicle, software attach, and robotics optionality are underwritten too lightly relative to the installed platform advantage.",
      bestExpression:
        "Cleaner than a semiconductor basket because the thesis needs concentration in autonomy compute, not generic cyclical silicon or memory beta.",
      confirms:
        "Automotive & Robotics revenue scales, DRIVE platform wins broaden, and fleet operators standardize on NVIDIA-heavy stacks.",
      breaks:
        "AV deployment stays niche, compute intensity per mile compresses faster than expected, or OEMs push lower-cost in-house alternatives into volume.",
      watchItems: ["DRIVE wins", "Auto segment growth", "Edge ASP durability"]
    },
    {
      key: "uber",
      symbol: "UBER",
      name: "Uber",
      direction: "Long",
      role: "Commercialization platform winner",
      conviction: 8,
      horizon: "18-36m",
      marketExpectation:
        "Mostly valued as a mobility plus delivery cash-flow story, with only partial credit for AV optionality.",
      ourView:
        "The market still under-models how much commercial value the platform can keep if AV supply scales through Uber.",
      mispriced:
        "The market underappreciates how demand aggregation, fleet ops, local density, and insurance/fleet services could allow Uber to monetize AV growth without owning the capex stack.",
      bestExpression:
        "Cleaner than OEMs or pure-play AV operators because Uber can capture network economics while outsourcing hardware risk and technology iteration.",
      confirms:
        "More AV partners launch into the marketplace, attach rates rise inside dense cities, and Uber keeps take rate plus ancillary economics on mixed human/AV fleets.",
      breaks:
        "AV operators go direct at scale, regulatory friction slows city-by-city launches, or Uber facilitates traffic without retaining economics.",
      watchItems: ["Partner launches", "AV take-rate logic", "Marketplace margins"]
    },
    {
      key: "pgr",
      symbol: "PGR",
      name: "Progressive",
      direction: "Short",
      role: "Personal auto liability migration short",
      conviction: 7,
      horizon: "24-48m",
      marketExpectation:
        "Current underwriting strength and premium growth are being capitalized as if the personal auto pool remains durable.",
      ourView:
        "The pool deserves a shorter duration multiple once claims compression and liability migration become visible enough to matter.",
      mispriced:
        "Claims frequency compression and liability migration can erode the most profitable pool sooner than current multiples imply once operated miles become visible.",
      bestExpression:
        "Cleaner than a generic insurance short because Progressive is one of the purest scaled exposures to personal auto underwriting economics.",
      confirms:
        "AV safety evidence improves, commercial liability structures gain share, and investor focus shifts from current pricing power to long-run premium pool durability.",
      breaks:
        "AV adoption stays slower than expected, personal auto pricing offsets any frequency pressure, or regulators protect the incumbent personal-lines model for longer.",
      watchItems: ["Frequency trends", "Combined ratio", "Commercial liability migration"]
    },
    {
      key: "cprt",
      symbol: "CPRT",
      name: "Copart",
      direction: "Short",
      role: "Accident-linked volume short",
      conviction: 6,
      horizon: "24-48m",
      marketExpectation:
        "The market is still paying for durable salvage flow and structurally favorable total-loss trends.",
      ourView:
        "Accident-linked supply should look less durable once more miles are managed, safer, and commercially optimized.",
      mispriced:
        "Long-run accident volume compression, cleaner fleet maintenance, and insurer procurement changes can pressure the supply base that supports premium multiples.",
      bestExpression:
        "Cleaner than a legacy automaker short because Copart is directly tied to accident-linked salvage activity rather than cyclical unit sales.",
      confirms:
        "Collision frequency declines, managed fleets steer repair more efficiently, and salvage supply growth slows relative to investor expectations.",
      breaks:
        "Vehicle complexity and repair costs keep total-loss rates elevated, miles traveled keep expanding faster than frequency falls, or insurers remain dependent on existing salvage channels.",
      watchItems: ["Salvage volumes", "Total-loss mix", "Insurer sourcing behavior"]
    }
  ],
  valuations: {
    nvda: {
      symbol: "NVDA",
      name: "NVIDIA",
      direction: "long",
      currentPrice: 182,
      assumptionDate: "Dashboard anchor: March 2026",
      horizon: "24-36m",
      marketExpectation:
        "The market is paying for AI leadership and still treating automotive as a small line with long-dated optionality.",
      ourView:
        "Automotive and robotics can become large enough to support both mix improvement and narrative durability within the next two to three years.",
      keyDriver: "Automotive & Robotics revenue becoming material enough to change segment mix, not just headline optionality.",
      assumptions: [
        { label: "Base case horizon", value: "24-36m" },
        { label: "Base auto / robotics line", value: "$8B" },
        { label: "Base blended multiple", value: "27x" },
        { label: "Current anchor", value: "$182" }
      ],
      financialDate: "Source frame: NVIDIA Q3 FY2026",
      sourceLine: "Official reference point: investor.nvidia.com, Nov. 19, 2025",
      financialSnapshot: [
        { label: "Revenue base", value: "$130B+", note: "AI data center still dominates the P&L." },
        { label: "Gross margin", value: "70%+", note: "Core quality remains the valuation backstop." },
        { label: "Auto / robotics quarterly", value: "$592M", note: "Still small, but now large enough to monitor." },
        { label: "Net cash profile", value: "Strong", note: "Balance sheet allows continued platform investment." },
        { label: "Capital intensity", value: "Low", note: "The thesis is margin and mix, not capex strain." },
        { label: "What matters", value: "Mix shift", note: "The stock does not need auto to be huge, only relevant." }
      ],
      modelAudit: [
        {
          driver: "Core AI revenue duration",
          market: "High growth stays intact, but normalizes into a still-premium multiple.",
          underwriting: "Core AI remains strong enough that auto can add upside without carrying the stock alone."
        },
        {
          driver: "Auto / robotics revenue",
          market: "Optionality bucket with limited near-term EPS impact.",
          underwriting: "$8B base case is enough to make the segment narratively and mix-relevant."
        },
        {
          driver: "Edge compute intensity",
          market: "Some inference upside, but not much AV-specific scarcity is assumed.",
          underwriting: "Managed AV miles remain compute-heavy enough to support differentiated edge economics."
        },
        {
          driver: "Multiple support",
          market: "Premium multiple survives while AI leadership holds.",
          underwriting: "Auto and robotics can help sustain duration rather than just add a one-time boost."
        }
      ],
      operatingMonitor: [
        {
          title: "Segment proof",
          body: "Quarterly Automotive & Robotics revenue needs to keep scaling fast enough that investors stop treating it as a side project."
        },
        {
          title: "Platform wins",
          body: "DRIVE platform design wins and partner standardization matter more than one-off automotive announcements."
        },
        {
          title: "Inference economics",
          body: "The edge case strengthens only if AV fleets remain sensor- and inference-heavy rather than commoditizing quickly."
        }
      ],
      pricedIn: "AI training leadership, elevated data-center margins, and continued core compute scarcity.",
      notPricedIn: "A credible AV/robotics edge franchise with software attach and recurring inference demand per operated mile.",
      explanation:
        "The stock already reflects a dominant AI franchise. The thesis extension is that AV and robotics become large enough to matter to mix, narrative, and multiple durability.",
      whyBest:
        "NVIDIA is the cleanest path to the compute layer of operated miles. A basket dilutes the one piece of the stack that directly benefits from more autonomous miles, more sensing, and more onboard inference.",
      chartLabels: ["2026", "2027", "2028", "2029", "2030"],
      pricePath: [182, 187, 193, 199, 205],
      scenarios: [
        {
          key: "bear",
          label: "Bear",
          target: 145,
          driverA: "$215B total revenue",
          driverB: "$4B auto & robotics",
          driverC: "24x core multiple",
          narrative: "AV remains non-material and the auto segment never escapes proof-of-concept status."
        },
        {
          key: "base",
          label: "Base",
          target: 205,
          driverA: "$235B total revenue",
          driverB: "$8B auto & robotics",
          driverC: "27x blended multiple",
          narrative: "Auto/robotics becomes a visible earnings bridge and supports a cleaner SOTP argument."
        },
        {
          key: "bull",
          label: "Bull",
          target: 238,
          driverA: "$255B total revenue",
          driverB: "$13B auto & robotics",
          driverC: "30x blended multiple",
          narrative: "AV compute becomes a recognized edge franchise rather than a call option buried in the model."
        }
      ],
      bridge: [
        { label: "Current market", delta: 0 },
        { label: "Core AI duration", delta: 11 },
        { label: "Auto mix inflection", delta: 6 },
        { label: "AV / robotics optionality", delta: 9 },
        { label: "Execution discount", delta: -3 }
      ],
      sensitivity: {
        rowLabel: "Auto & robotics revenue",
        rows: ["$5B", "$8B", "$11B", "$14B"],
        columnLabel: "Blended multiple",
        columns: ["26x", "29x", "32x", "35x"],
        values: [
          [154, 168, 182, 196],
          [168, 182, 196, 210],
          [182, 196, 210, 224],
          [196, 210, 224, 238]
        ]
      },
      mustBeTrue: [
        "Automotive & Robotics grows faster than the market currently extrapolates.",
        "AV fleets remain compute-heavy at the edge rather than rapidly commoditizing.",
        "NVIDIA sustains platform leverage versus a fragmented OEM-specific stack."
      ]
    },
    uber: {
      symbol: "UBER",
      name: "Uber",
      direction: "long",
      currentPrice: 75,
      assumptionDate: "Dashboard anchor: March 2026",
      horizon: "18-36m",
      marketExpectation:
        "The stock is still mostly framed around core mobility, delivery, and FCF execution.",
      ourView:
        "AV commercialization can add platform economics without forcing Uber to own the most capital-intensive layer of the stack.",
      keyDriver: "Marketplace capture on mixed human and AV fleets, layered on top of visible FCF growth.",
      assumptions: [
        { label: "Base case horizon", value: "18-36m" },
        { label: "Base gross bookings", value: "$245B" },
        { label: "Base FCF margin", value: "7%" },
        { label: "Current anchor", value: "$75" }
      ],
      financialDate: "Source frame: Uber FY2024 results + AV partnership updates",
      sourceLine: "Official reference points: investor.uber.com, Feb. 2025 and partnership releases",
      financialSnapshot: [
        { label: "Gross bookings base", value: "$160B+", note: "Scale is already visible without AV." },
        { label: "FCF profile", value: "$6B+", note: "The equity already screens as a cash-flow compounder." },
        { label: "MAPC base", value: "170M+", note: "Demand aggregation is the strategic asset." },
        { label: "Margin debate", value: "Execution plus mix", note: "The debate is how much AV lifts take rate and utilization." },
        { label: "Balance-sheet burden", value: "Light", note: "Uber does not need to own the hardware stack." },
        { label: "What matters", value: "Commercial capture", note: "AV value accrues only if the marketplace keeps the rider relationship." }
      ],
      modelAudit: [
        {
          driver: "Gross bookings growth",
          market: "Mobility and delivery keep compounding on a proven base.",
          underwriting: "Core growth stays healthy, but the AV layer adds a second leg of monetization."
        },
        {
          driver: "FCF margin",
          market: "Execution pushes margins higher even without a major AV contribution.",
          underwriting: "Mixed fleets improve utilization and create room for incremental service economics."
        },
        {
          driver: "AV take-rate capture",
          market: "Some optionality exists, but most economics are assumed to stay with partners.",
          underwriting: "Uber keeps routing, demand, and some fleet / insurance service economics."
        },
        {
          driver: "Capital structure of the thesis",
          market: "Uber remains primarily a marketplace equity.",
          underwriting: "That is the point: upside without the deepest capital burden or regulatory ownership."
        }
      ],
      operatingMonitor: [
        {
          title: "Partner density",
          body: "The equity gets more interesting as AV launches move from isolated pilots into repeatable city-by-city marketplace density."
        },
        {
          title: "Take-rate evidence",
          body: "The market needs proof that Uber retains meaningful economics rather than just acting as traffic facilitator."
        },
        {
          title: "Service layering",
          body: "Fleet ops, insurance, and local dispatch tools are the pieces that can make AV monetization look durable."
        }
      ],
      pricedIn: "Mobility and delivery execution, improving FCF, and moderate margin progression.",
      notPricedIn: "AV commercialization, higher utilization economics, and insurance / fleet ops services inside the marketplace.",
      explanation:
        "Uber does not need to win the autonomy stack. It only needs to remain the default commercial interface between riders, fleets, and local market density.",
      whyBest:
        "The platform is a cleaner instrument than OEMs or pure-play AV operators because it can participate in upside without owning the deepest capex or regulatory burden.",
      chartLabels: ["2026", "2027", "2028", "2029", "2030"],
      pricePath: [75, 78, 81, 84, 88],
      scenarios: [
        {
          key: "bear",
          label: "Bear",
          target: 62,
          driverA: "$220B gross bookings",
          driverB: "4% FCF margin",
          driverC: "Minimal AV capture",
          narrative: "AV partners keep economics or launch outside Uber-heavy demand pools."
        },
        {
          key: "base",
          label: "Base",
          target: 88,
          driverA: "$245B gross bookings",
          driverB: "7% FCF margin",
          driverC: "Measured AV capture",
          narrative: "Uber keeps marketplace density, earns partner economics, and adds service layers around fleets."
        },
        {
          key: "bull",
          label: "Bull",
          target: 108,
          driverA: "$270B gross bookings",
          driverB: "10% FCF margin",
          driverC: "High AV attach",
          narrative: "Mixed fleets lift utilization, margin, and local network power faster than consensus expects."
        }
      ],
      bridge: [
        { label: "Current market", delta: 0 },
        { label: "Mobility FCF durability", delta: 5 },
        { label: "Delivery and ads mix", delta: 3 },
        { label: "AV marketplace capture", delta: 6 },
        { label: "Insurance / fleet ops optionality", delta: 3 },
        { label: "Partner bypass risk", delta: -4 }
      ],
      sensitivity: {
        rowLabel: "FCF margin",
        rows: ["4%", "6%", "8%", "10%"],
        columnLabel: "AV take-rate capture",
        columns: ["1%", "2%", "3%", "4%"],
        values: [
          [68, 72, 76, 80],
          [74, 79, 84, 89],
          [80, 86, 92, 98],
          [86, 93, 100, 107]
        ]
      },
      mustBeTrue: [
        "Uber remains the default demand aggregator in high-density AV markets.",
        "Partners accept Uber as a commercial interface rather than bypassing it at scale.",
        "Incremental fleet and insurance services add economics without consuming major capex."
      ]
    },
    pgr: {
      symbol: "PGR",
      name: "Progressive",
      direction: "short",
      currentPrice: 201,
      assumptionDate: "Dashboard anchor: March 2026",
      horizon: "24-48m",
      marketExpectation:
        "The market is still capitalizing strong underwriting and policy growth as if the personal auto pool remains long-duration.",
      ourView:
        "The stock should rerate lower once investors give more weight to frequency compression and liability migration, even if the near-term P&L stays strong.",
      keyDriver: "How quickly claims frequency, liability architecture, and the personal auto pool start to compress under operated miles.",
      assumptions: [
        { label: "Base case horizon", value: "24-48m" },
        { label: "Base claims delta", value: "-5%" },
        { label: "Base forward multiple", value: "14x" },
        { label: "Current anchor", value: "$201" }
      ],
      financialDate: "Source frame: Progressive monthly results, Feb. 2026",
      sourceLine: "Official reference point: investors.progressive.com, Mar. 18, 2026",
      financialSnapshot: [
        { label: "Net premiums written", value: "$7.0B / month", note: "Current momentum is still very strong." },
        { label: "Combined ratio", value: "85.7", note: "Near-term underwriting remains excellent." },
        { label: "Policies in force", value: "39.2M", note: "Personal auto scale is still compounding." },
        { label: "Direct auto growth", value: "14% y/y", note: "The market still sees share gain and execution." },
        { label: "Short type", value: "Duration / multiple", note: "This is not a collapse short." },
        { label: "What matters", value: "Pool durability", note: "The key issue is when investors question the duration of personal auto." }
      ],
      modelAudit: [
        {
          driver: "Premium pool duration",
          market: "Personal auto remains a durable compounding line for years.",
          underwriting: "The market eventually shortens the duration as liability migrates and safer fleets matter."
        },
        {
          driver: "Claims frequency",
          market: "Still cyclical and manageable through pricing.",
          underwriting: "Even moderate frequency compression can matter once the market starts capitalizing the pool differently."
        },
        {
          driver: "Combined ratio quality",
          market: "Best-in-class execution justifies a premium.",
          underwriting: "Execution can stay strong and the stock can still de-rate on duration."
        },
        {
          driver: "Multiple support",
          market: "High-quality insurer deserves a premium earnings multiple.",
          underwriting: "A premium multiple is harder to defend once the pool looks structurally shorter-lived."
        }
      ],
      operatingMonitor: [
        {
          title: "Claims evidence",
          body: "The short needs credible real-world safety improvement data to start mattering for the multiple."
        },
        {
          title: "Management tone",
          body: "Any shift in insurer commentary around frequency, commercial liability, or AV exposure matters more than one monthly print."
        },
        {
          title: "Market framing",
          body: "The break in the stock will likely come when investors debate duration, not when monthly underwriting first softens."
        }
      ],
      pricedIn: "Excellent underwriting, strong premium growth, and a market that still values current economics over duration risk.",
      notPricedIn: "A structural de-rating once investors treat personal auto as a shrinking rather than compounding pool.",
      explanation:
        "This is a duration and multiple short, not a near-term operating collapse. The debate is when the market stops capitalizing peak underwriting as if the pool is perpetual.",
      whyBest:
        "Progressive is the cleanest listed expression of personal auto underwriting economics. A broader insurance short dilutes the specific pool at risk.",
      chartLabels: ["2026", "2027", "2028", "2029", "2030"],
      pricePath: [201, 196, 191, 186, 182],
      scenarios: [
        {
          key: "bull",
          label: "Bull",
          target: 160,
          driverA: "-10% claims frequency vs baseline",
          driverB: "85 combined ratio",
          driverC: "12x forward earnings",
          narrative: "AV safety evidence becomes commercially relevant and the market starts discounting premium pool duration."
        },
        {
          key: "base",
          label: "Base",
          target: 182,
          driverA: "-5% claims frequency vs baseline",
          driverB: "87 combined ratio",
          driverC: "14x forward earnings",
          narrative: "The market begins to recognize slower pool growth and assigns a lower duration multiple."
        },
        {
          key: "bear",
          label: "Bear",
          target: 228,
          driverA: "Frequency broadly stable",
          driverB: "85 combined ratio",
          driverC: "16x forward earnings",
          narrative: "Underwriting stays elite and investors continue capitalizing near-term profitability as if structural risk is remote."
        }
      ],
      bridge: [
        { label: "Current market", delta: 0 },
        { label: "Underwriting normalization", delta: -7 },
        { label: "Premium pool duration", delta: -6 },
        { label: "Claims compression", delta: -5 },
        { label: "Multiple de-rating", delta: -1 }
      ],
      sensitivity: {
        rowLabel: "Claims frequency change",
        rows: ["-2%", "-5%", "-8%", "-11%"],
        columnLabel: "Forward P/E",
        columns: ["17x", "15x", "13x", "11x"],
        values: [
          [219, 205, 191, 177],
          [210, 196, 182, 168],
          [201, 187, 173, 159],
          [192, 178, 164, 150]
        ]
      },
      mustBeTrue: [
        "Commercial AV safety evidence translates into insurer and investor behavior.",
        "Personal auto premium growth slows before the market expects.",
        "The stock’s multiple compresses as the pool is viewed as duration risk, not simply as execution."
      ]
    },
    cprt: {
      symbol: "CPRT",
      name: "Copart",
      direction: "short",
      currentPrice: 36,
      assumptionDate: "Dashboard anchor: March 2026",
      horizon: "24-48m",
      marketExpectation:
        "The market still assumes accident-linked salvage flows are structurally resilient enough to justify a premium multiple.",
      ourView:
        "The volume base should look less durable if safer fleets start to compress accident-linked supply over time.",
      keyDriver: "Whether accident-linked salvage flows remain structurally durable once miles become safer and more centrally managed.",
      assumptions: [
        { label: "Base case horizon", value: "24-48m" },
        { label: "Base volume CAGR", value: "0%" },
        { label: "Base accident compression", value: "5%" },
        { label: "Current anchor", value: "$36" }
      ],
      financialDate: "Source frame: Copart FY2025 10-K / FY2026 monitoring",
      sourceLine: "Official reference point: sec.gov Copart 10-K filed Sept. 26, 2025",
      financialSnapshot: [
        { label: "Revenue base", value: "$4B+", note: "High-quality operator with strong historical execution." },
        { label: "Margin profile", value: "High", note: "The market pays for scarcity and operating discipline." },
        { label: "Volume dependency", value: "Insurance-linked", note: "The quality of the model still depends on salvage inflow." },
        { label: "Capital intensity", value: "Manageable", note: "This is not a balance-sheet stress thesis." },
        { label: "Short type", value: "Volume-duration", note: "The debate is long-run supply resilience." },
        { label: "What matters", value: "Accident supply", note: "If safer fleets reduce inflow, the premium multiple gets harder to justify." }
      ],
      modelAudit: [
        {
          driver: "Salvage volume growth",
          market: "Supply remains structurally resilient enough to compound over time.",
          underwriting: "Volume growth slows materially once managed fleets reduce accident intensity."
        },
        {
          driver: "Total-loss mix",
          market: "Vehicle complexity and repair costs keep the model well supplied.",
          underwriting: "Those supports can persist, but may not fully offset lower accident intensity."
        },
        {
          driver: "Insurer dependence",
          market: "The network remains deeply embedded in insurer workflows.",
          underwriting: "Dependence remains high, but the inflow base can still lose durability."
        },
        {
          driver: "Multiple support",
          market: "Premium quality warrants premium earnings.",
          underwriting: "If supply stops looking structurally advantaged, the premium should compress."
        }
      ],
      operatingMonitor: [
        {
          title: "Unit and volume read",
          body: "The short improves only if volume growth starts to normalize against still-high expectations."
        },
        {
          title: "Accident ecosystem durability",
          body: "Repair inflation and vehicle complexity may delay the short, so the evidence needs to be read over a longer horizon."
        },
        {
          title: "Insurer behavior",
          body: "Any shift in insurer sourcing or managed-fleet repair loops would matter more than generic macro auto weakness."
        }
      ],
      pricedIn: "Durable total-loss growth, insurer dependence on Copart's network, and premium valuation for resilient accident-linked volume.",
      notPricedIn: "Long-run supply compression from safer fleets, cleaner repair loops, and lower collision frequency per mile.",
      explanation:
        "The bear case is not that salvage disappears. It is that the market may be overcapitalizing a flow base tied to the very friction autonomy is meant to reduce.",
      whyBest:
        "Copart is more direct than an automaker short because it sits downstream of accident activity rather than upstream of cyclical unit demand.",
      chartLabels: ["2026", "2027", "2028", "2029", "2030"],
      pricePath: [36, 35, 34, 33, 32],
      scenarios: [
        {
          key: "bull",
          label: "Bull",
          target: 28,
          driverA: "-2% salvage volume CAGR",
          driverB: "10% lower accident-linked supply",
          driverC: "24x earnings",
          narrative: "Collision frequency compresses enough to challenge the assumption of structurally rising salvage flow."
        },
        {
          key: "base",
          label: "Base",
          target: 32,
          driverA: "0% salvage volume CAGR",
          driverB: "5% lower accident-linked supply",
          driverC: "28x earnings",
          narrative: "Volume growth normalizes as accident ecosystems lose some intensity under managed fleets."
        },
        {
          key: "bear",
          label: "Bear",
          target: 40,
          driverA: "+3% salvage volume CAGR",
          driverB: "Supply remains resilient",
          driverC: "32x earnings",
          narrative: "Vehicle complexity and repair inflation keep total-loss flows elevated despite better driving systems."
        }
      ],
      bridge: [
        { label: "Current market", delta: 0 },
        { label: "Salvage mix normalization", delta: -2 },
        { label: "Lower accident supply", delta: -1 },
        { label: "Fleet repair steering", delta: -1 },
        { label: "Multiple reset", delta: 0 }
      ],
      sensitivity: {
        rowLabel: "Salvage volume CAGR",
        rows: ["+4%", "+2%", "0%", "-2%"],
        columnLabel: "Accident supply compression",
        columns: ["0%", "5%", "10%", "15%"],
        values: [
          [39, 37, 35, 33],
          [37, 35, 33, 31],
          [35, 33, 31, 29],
          [33, 31, 29, 27]
        ]
      },
      mustBeTrue: [
        "Collision frequency declines enough to matter for salvage inflow.",
        "Managed fleets steer repair and disposal more efficiently than the legacy ecosystem.",
        "Investors stop paying peak multiples for what is partly an accident-volume business."
      ]
    }
  },
  scenario: {
    presets: {
      base: {
        label: "Base 24m",
        avAdoption: 58,
        uberCapture: 61,
        computeIntensity: 64,
        claimsImprovement: 56,
        regulatoryFriction: 43,
        electrification: 59
      },
      upside: {
        label: "Faster rollout",
        avAdoption: 78,
        uberCapture: 73,
        computeIntensity: 76,
        claimsImprovement: 69,
        regulatoryFriction: 28,
        electrification: 71
      },
      downside: {
        label: "Delayed rollout",
        avAdoption: 36,
        uberCapture: 42,
        computeIntensity: 48,
        claimsImprovement: 39,
        regulatoryFriction: 72,
        electrification: 45
      }
    },
    positions: {
      nvda: {
        baseUpside: 18,
        baseDownside: -13,
        baseConviction: 82,
        exposures: {
          avAdoption: 0.28,
          uberCapture: 0.06,
          computeIntensity: 0.35,
          claimsImprovement: 0.05,
          regulatoryFriction: -0.18,
          electrification: 0.14
        }
      },
      uber: {
        baseUpside: 20,
        baseDownside: -14,
        baseConviction: 79,
        exposures: {
          avAdoption: 0.25,
          uberCapture: 0.35,
          computeIntensity: 0.08,
          claimsImprovement: 0.08,
          regulatoryFriction: -0.22,
          electrification: 0.12
        }
      },
      pgr: {
        baseUpside: 22,
        baseDownside: -11,
        baseConviction: 72,
        exposures: {
          avAdoption: 0.23,
          uberCapture: 0.04,
          computeIntensity: 0.04,
          claimsImprovement: 0.33,
          regulatoryFriction: -0.24,
          electrification: 0.06
        }
      },
      cprt: {
        baseUpside: 16,
        baseDownside: -10,
        baseConviction: 66,
        exposures: {
          avAdoption: 0.21,
          uberCapture: 0.02,
          computeIntensity: 0.02,
          claimsImprovement: 0.28,
          regulatoryFriction: -0.18,
          electrification: 0.13
        }
      }
    }
  },
  riskMatrix: {
    columns: [
      { key: "nvda", label: "NVDA" },
      { key: "uber", label: "UBER" },
      { key: "pgr", label: "PGR" },
      { key: "cprt", label: "CPRT" }
    ],
    rows: [
      {
        factor: "AI / compute factor",
        entries: {
          nvda: { heat: 5, note: "The thesis rides directly on sustained demand for autonomy compute and software content." },
          uber: { heat: 2, note: "Important indirectly because cheaper compute broadens partner supply and route economics." },
          pgr: { heat: 1, note: "Only matters second-order through faster AV adoption." },
          cprt: { heat: 1, note: "Second-order exposure through faster safety adoption." }
        }
      },
      {
        factor: "Auto cyclicality",
        entries: {
          nvda: { heat: 2, note: "Less exposed than suppliers tied to unit volumes; the thesis is content and mix, not units alone." },
          uber: { heat: 2, note: "Demand is local and usage-based, not especially tied to new-vehicle cycles." },
          pgr: { heat: 1, note: "Current earnings are more underwriting-driven than auto-cycle driven." },
          cprt: { heat: 3, note: "Salvage flow can move with used vehicle values and total-loss behavior." }
        }
      },
      {
        factor: "Insurance factor",
        entries: {
          nvda: { heat: 1, note: "Minimal direct exposure." },
          uber: { heat: 3, note: "Optionality improves if Uber gains around fleet liability and insurance operations." },
          pgr: { heat: 5, note: "Direct core exposure to the factor being challenged." },
          cprt: { heat: 4, note: "Insurer workflows matter for supply and recovery economics." }
        }
      },
      {
        factor: "Accident frequency",
        entries: {
          nvda: { heat: 2, note: "Lower accident frequency validates AV adoption and supports compute demand." },
          uber: { heat: 3, note: "Higher safety can strengthen marketplace economics over time." },
          pgr: { heat: 5, note: "This is the central long-run pressure point on the short." },
          cprt: { heat: 5, note: "Accident-linked supply sits at the center of the bear case." }
        }
      },
      {
        factor: "Regulatory risk",
        entries: {
          nvda: { heat: 3, note: "A slower regulatory path delays realization of the edge franchise but does not impair the core AI business." },
          uber: { heat: 5, note: "City-by-city approvals determine how quickly platform capture becomes visible." },
          pgr: { heat: 4, note: "The short needs regulation to permit enough AV growth to matter." },
          cprt: { heat: 4, note: "Safer operated miles must scale before accident ecosystems reprice." }
        }
      },
      {
        factor: "Rate sensitivity",
        entries: {
          nvda: { heat: 3, note: "High-duration growth exposure still matters for the multiple." },
          uber: { heat: 2, note: "Less duration-heavy than hardware or pre-profit autonomy names." },
          pgr: { heat: 2, note: "Investment income is supportive but not the center of the thesis." },
          cprt: { heat: 2, note: "Mostly valuation multiple sensitivity." }
        }
      },
      {
        factor: "EV penetration",
        entries: {
          nvda: { heat: 3, note: "Helps by supporting the managed-fleet architecture autonomy likely scales through." },
          uber: { heat: 3, note: "Electrified fleets improve economics and help local fleet operations." },
          pgr: { heat: 2, note: "Indirect via faster fleet modernization." },
          cprt: { heat: 3, note: "Changes repair economics and can alter total-loss behavior." }
        }
      },
      {
        factor: "Broad market beta",
        entries: {
          nvda: { heat: 4, note: "Still the highest-beta position in the book." },
          uber: { heat: 3, note: "Material but more operating-driven than pure duration names." },
          pgr: { heat: 2, note: "Lower beta, though still exposed to market multiple shifts." },
          cprt: { heat: 2, note: "More idiosyncratic, but not immune to market de-risking." }
        }
      }
    ]
  },
  basisRisk: [
    {
      title: "Why NVDA is cleaner than a semis ETF",
      body:
        "A semis basket adds memory, handset, PC, and cyclical inventory noise. The thesis needs concentrated exposure to edge inference, sensor fusion, and autonomy compute content, not broad semiconductor beta."
    },
    {
      title: "Why UBER is cleaner than an OEM",
      body:
        "The commercial prize is routing, density, local demand, and fleet utilization. OEMs carry manufacturing, platform, and regulatory capital burdens that can swamp the commercialization signal."
    },
    {
      title: "Why PGR is cleaner than a broad insurance short",
      body:
        "The target is the personal auto pool. A broad insurance short drags in property-cat, commercial lines, and other businesses that do not directly express liability migration."
    },
    {
      title: "Why CPRT is cleaner than an automaker short",
      body:
        "A legacy automaker short mostly says something about product cycles and capital intensity. Copart is a purer downstream bet on how much accident-linked activity survives."
    }
  ],
  killSwitches: [
    {
      title: "Stalled AV utilization",
      summary: "If utilization never moves beyond pilot-level density, the operated-mile value migration stays theoretical.",
      action: "Cut UBER to watch-size, keep NVDA only as core AI exposure, and delay the downstream shorts until density improves."
    },
    {
      title: "Safety incidents / regulatory pause",
      summary: "A high-profile incident cluster can delay city approvals and reset commercialization timetables.",
      action: "Keep NVDA as the cleaner long, but cut UBER sizing and cover the shorts until the rollout window reopens."
    },
    {
      title: "Uber facilitates traffic without capturing economics",
      summary: "If operators use Uber only as a customer-acquisition shell, the platform uplift is far smaller than the thesis assumes.",
      action: "Move the long book back toward NVDA and away from UBER until take-rate and service economics are clearer."
    },
    {
      title: "AV claims edge narrows materially",
      summary: "If insurance evidence shows only modest improvement versus human drivers, the PGR and CPRT shorts lose a major structural leg.",
      action: "Cover PGR and CPRT first and keep only residual timing exposure while the evidence is re-underwritten."
    },
    {
      title: "Accident ecosystems stay resilient longer than expected",
      summary: "Repair inflation, miles traveled, and vehicle complexity can keep salvage and personal-auto economics more durable than the thematic case implies.",
      action: "Run PGR and CPRT as small, slow-duration positions rather than as catalyst-driven shorts."
    }
  ],
  market: {
    ev: {
      metrics: [
        { label: "Fleet EV architecture", display: "Supportive", note: "Centralized charging and maintenance are moving in the right direction for managed fleets." },
        { label: "Battery cost direction", display: "Still easing", note: "Lower pack cost helps utilization-heavy commercial fleets clear better economics." },
        { label: "Charging readiness", display: "Improving, uneven", note: "No longer a universal blocker, but still geography-specific." },
        { label: "Book read-through", display: "Helps NVDA / UBER", note: "Electrified fleets make AV commercialization easier to underwrite." }
      ],
      trend: {
        labels: ["2022", "2023", "2024", "2025", "2026"],
        values: [10, 12, 14, 16, 18]
      },
      cards: [
        {
          title: "Battery and charging context",
          body:
            "Cheaper packs and denser depot charging matter because autonomous fleets need lower operating cost per mile to clear commercialization thresholds."
        },
        {
          title: "Minerals and supply chain",
          body:
            "Materials tightness still matters, but the long-run direction is toward more scalable electrified fleets, which is the likely physical architecture for AV deployment."
        },
        {
          title: "Fleet commercialization",
          body:
            "Electrification supports higher utilization fleets by lowering fuel and maintenance volatility. That improves the economics of operated miles before autonomy is even fully scaled."
        },
        {
          title: "Why EV scaling matters for AV",
          body:
            "The AV thesis becomes easier to underwrite when the fleet is already moving toward software-managed, centrally maintained, commercially financed vehicles."
        }
      ]
    },
    av: {
      metrics: [
        { label: "Commercial AV footprint", display: "Multiple live U.S. cities", note: "Commercial evidence now exists outside a single launch geography." },
        { label: "Uber platform path", display: "Partnership-led", note: "The platform case is now about commercial routing power, not concept only." },
        { label: "China density proof", display: "Useful, not fully portable", note: "Good for unit-economics read-through, but not a one-for-one U.S. transfer." },
        { label: "Regulatory stance", display: "Still city-by-city", note: "Timing remains the gating variable for UBER, PGR, and CPRT." }
      ],
      trend: {
        labels: ["2024", "2025", "2026"],
        values: [4, 9, 15]
      },
      operators: [
        {
          name: "Waymo",
          status: "Commercial leader",
          footprint: "Phoenix, San Francisco, Los Angeles, Austin, Atlanta, Miami, Washington pipeline",
          implication: "Best proof that paid AV demand can exist in dense urban settings."
        },
        {
          name: "Uber AV",
          status: "Commercialization platform",
          footprint: "Partnership-led city rollout path",
          implication: "If AV supply wants demand density, Uber remains the most scalable commercial interface."
        },
        {
          name: "Baidu / Pony.ai / WeRide",
          status: "China scale cohort",
          footprint: "Beijing, Guangzhou, Shenzhen and adjacent Tier 1 markets",
          implication: "Important evidence that high-density robotaxi economics can improve faster in more permissive urban systems."
        },
        {
          name: "Tesla / Mobileye / Wayve",
          status: "Watchlist",
          footprint: "Austin, Munich, London, Seoul and OEM corridors",
          implication: "Useful for monitoring edge cases, regulatory change, and alternate commercialization paths."
        }
      ],
      regulatory: [
        {
          region: "U.S. Sun Belt",
          stance: "Permissive",
          detail: "Best near-term path for commercial density and clearer operational feedback loops."
        },
        {
          region: "China Tier 1",
          stance: "Structured but accelerating",
          detail: "High-density data points matter for utilization and unit economics even if they are not perfectly transferable."
        },
        {
          region: "Europe / UK",
          stance: "Measured",
          detail: "Important for long-run proof of broader regulatory portability, but likely not the first source of scale."
        }
      ]
    }
  },
  map: {
    locations: [
      {
        id: "san-francisco",
        city: "San Francisco",
        region: "California, United States",
        geography: "us",
        lat: 37.7749,
        lon: -122.4194,
        operators: ["Waymo", "Uber", "Zoox"],
        status: "Commercial",
        stage: "commercial",
        regulation: "structured",
        evRelevance: "medium",
        avScore: 96,
        evScore: 68,
        regulationScore: 74,
        portfolioScore: 95,
        why: "The cleanest U.S. proof that paid urban AV service can operate in difficult traffic, not just sun-belt simplicity.",
        relevance: { nvda: "High", uber: "High", pgr: "Medium", cprt: "Medium" },
        note: "Density is the point. A city that works here tells us more than a city that works only in ideal road geometry."
      },
      {
        id: "phoenix",
        city: "Phoenix",
        region: "Arizona, United States",
        geography: "us",
        lat: 33.4484,
        lon: -112.074,
        operators: ["Waymo"],
        status: "Commercial",
        stage: "commercial",
        regulation: "open",
        evRelevance: "medium",
        avScore: 88,
        evScore: 58,
        regulationScore: 86,
        portfolioScore: 82,
        why: "Still the benchmark for clean, scaled AV service and useful for validating repeat usage and safety claims.",
        relevance: { nvda: "Medium", uber: "Medium", pgr: "Medium", cprt: "Medium" },
        note: "Phoenix is less about complexity and more about density, reliability, and repeat paid demand."
      },
      {
        id: "los-angeles",
        city: "Los Angeles",
        region: "California, United States",
        geography: "us",
        lat: 34.0522,
        lon: -118.2437,
        operators: ["Waymo", "Uber"],
        status: "Expansion",
        stage: "expansion",
        regulation: "structured",
        evRelevance: "high",
        avScore: 84,
        evScore: 78,
        regulationScore: 70,
        portfolioScore: 88,
        why: "A larger geography with broader consumer demand makes the commercialization problem more relevant to Uber and fleet operations.",
        relevance: { nvda: "High", uber: "High", pgr: "Low", cprt: "Low" },
        note: "LA matters because complexity and sprawl raise the bar for the marketplace layer."
      },
      {
        id: "austin",
        city: "Austin",
        region: "Texas, United States",
        geography: "us",
        lat: 30.2672,
        lon: -97.7431,
        operators: ["Waymo", "Tesla", "Uber"],
        status: "Commercial / multi-operator",
        stage: "commercial",
        regulation: "open",
        evRelevance: "high",
        avScore: 90,
        evScore: 73,
        regulationScore: 88,
        portfolioScore: 92,
        why: "A rare city where multiple commercialization paths can be observed at once, including platform aggregation.",
        relevance: { nvda: "High", uber: "High", pgr: "Medium", cprt: "Medium" },
        note: "Austin is where competition, regulation, and commercialization collide in a way investors can actually monitor."
      },
      {
        id: "atlanta",
        city: "Atlanta",
        region: "Georgia, United States",
        geography: "us",
        lat: 33.749,
        lon: -84.388,
        operators: ["Waymo", "Uber"],
        status: "Commercial",
        stage: "commercial",
        regulation: "open",
        evRelevance: "medium",
        avScore: 76,
        evScore: 61,
        regulationScore: 81,
        portfolioScore: 75,
        why: "Good read-through on whether the AV model can extend beyond flagship launch cities into more typical U.S. demand pools.",
        relevance: { nvda: "Medium", uber: "High", pgr: "Medium", cprt: "Low" },
        note: "Expansion beyond showcase cities is what starts turning theme into investable operating evidence."
      },
      {
        id: "miami",
        city: "Miami",
        region: "Florida, United States",
        geography: "us",
        lat: 25.7617,
        lon: -80.1918,
        operators: ["Waymo", "Uber"],
        status: "Commercial",
        stage: "commercial",
        regulation: "open",
        evRelevance: "high",
        avScore: 74,
        evScore: 72,
        regulationScore: 84,
        portfolioScore: 73,
        why: "Useful test for consumer adoption, weather variance, and fleet scaling in a tourism-heavy market.",
        relevance: { nvda: "Medium", uber: "High", pgr: "Low", cprt: "Low" },
        note: "If density persists in Miami, it strengthens the case that rollout is not limited to a few hand-picked cities."
      },
      {
        id: "washington-dc",
        city: "Washington, D.C.",
        region: "District of Columbia, United States",
        geography: "us",
        lat: 38.9072,
        lon: -77.0369,
        operators: ["Waymo", "Uber"],
        status: "Pipeline / policy signal",
        stage: "expansion",
        regulation: "structured",
        evRelevance: "medium",
        avScore: 72,
        evScore: 59,
        regulationScore: 79,
        portfolioScore: 80,
        why: "Important less for current rides and more because regulatory visibility in the capital can shape broader rollout credibility.",
        relevance: { nvda: "Low", uber: "Medium", pgr: "Medium", cprt: "Medium" },
        note: "A successful D.C. path says as much about politics and portability as it does about local demand."
      },
      {
        id: "shenzhen",
        city: "Shenzhen",
        region: "Guangdong, China",
        geography: "global",
        lat: 22.5431,
        lon: 114.0579,
        operators: ["Baidu Apollo", "Pony.ai"],
        status: "Commercial",
        stage: "commercial",
        regulation: "structured",
        evRelevance: "very-high",
        avScore: 89,
        evScore: 96,
        regulationScore: 77,
        portfolioScore: 86,
        why: "One of the best intersections of dense AV activity and EV manufacturing scale, making it crucial for the operated-mile cost stack.",
        relevance: { nvda: "High", uber: "Low", pgr: "Medium", cprt: "Medium" },
        note: "Shenzhen matters because commercialization and electrification are both tangible rather than conceptual."
      },
      {
        id: "beijing",
        city: "Beijing",
        region: "China",
        geography: "global",
        lat: 39.9042,
        lon: 116.4074,
        operators: ["Baidu Apollo", "Pony.ai"],
        status: "Commercial",
        stage: "commercial",
        regulation: "structured",
        evRelevance: "medium",
        avScore: 86,
        evScore: 67,
        regulationScore: 75,
        portfolioScore: 78,
        why: "A strong commercialization datapoint for dense urban AV utilization and municipal support.",
        relevance: { nvda: "High", uber: "Low", pgr: "Medium", cprt: "Low" },
        note: "The city is a reminder that rollout speed is partly a regulatory design problem, not just a technology problem."
      },
      {
        id: "guangzhou",
        city: "Guangzhou",
        region: "Guangdong, China",
        geography: "global",
        lat: 23.1291,
        lon: 113.2644,
        operators: ["Pony.ai", "WeRide", "Baidu Apollo"],
        status: "Commercial",
        stage: "commercial",
        regulation: "open",
        evRelevance: "high",
        avScore: 87,
        evScore: 84,
        regulationScore: 82,
        portfolioScore: 84,
        why: "Commercial density plus improving unit economics make Guangzhou a useful check on whether the model can move beyond subsidy optics.",
        relevance: { nvda: "High", uber: "Low", pgr: "Medium", cprt: "Medium" },
        note: "When order density improves here, it reinforces the argument that operated miles can compound economics."
      },
      {
        id: "tokyo",
        city: "Tokyo",
        region: "Japan",
        geography: "global",
        lat: 35.6762,
        lon: 139.6503,
        operators: ["Waymo", "Local OEMs"],
        status: "Pilot / watchlist",
        stage: "pilot",
        regulation: "structured",
        evRelevance: "high",
        avScore: 62,
        evScore: 76,
        regulationScore: 73,
        portfolioScore: 67,
        why: "A high-density global city that matters for proving portability outside North America and China.",
        relevance: { nvda: "Medium", uber: "Low", pgr: "Low", cprt: "Low" },
        note: "Tokyo is about regulatory portability and urban complexity, not near-term earnings."
      },
      {
        id: "london",
        city: "London",
        region: "United Kingdom",
        geography: "global",
        lat: 51.5074,
        lon: -0.1278,
        operators: ["Wayve", "Uber", "Waymo"],
        status: "Pilot / expansion",
        stage: "expansion",
        regulation: "structured",
        evRelevance: "high",
        avScore: 70,
        evScore: 81,
        regulationScore: 71,
        portfolioScore: 79,
        why: "A critical commercialization bridge for Uber and a useful test for whether managed fleets can scale in more restrictive urban regulation.",
        relevance: { nvda: "Medium", uber: "High", pgr: "Low", cprt: "Low" },
        note: "London is less about immediate scale and more about whether the platform model travels."
      },
      {
        id: "dubai",
        city: "Dubai",
        region: "United Arab Emirates",
        geography: "global",
        lat: 25.2048,
        lon: 55.2708,
        operators: ["Uber", "WeRide"],
        status: "Commercial / policy-led",
        stage: "expansion",
        regulation: "open",
        evRelevance: "medium",
        avScore: 68,
        evScore: 63,
        regulationScore: 85,
        portfolioScore: 71,
        why: "A reminder that top-down regulatory support can accelerate rollout even before dense organic demand is fully proven.",
        relevance: { nvda: "Medium", uber: "Medium", pgr: "Low", cprt: "Low" },
        note: "Dubai is a policy signal more than a pure demand signal, but policy matters for the path to commercialization."
      },
      {
        id: "munich",
        city: "Munich",
        region: "Germany",
        geography: "global",
        lat: 48.1351,
        lon: 11.582,
        operators: ["Mobileye", "Local OEMs"],
        status: "Pilot / OEM corridor",
        stage: "pilot",
        regulation: "structured",
        evRelevance: "very-high",
        avScore: 57,
        evScore: 88,
        regulationScore: 66,
        portfolioScore: 61,
        why: "More relevant to the EV and OEM stack than immediate AV revenues, but helpful for monitoring how autonomy content lands in premium vehicle platforms.",
        relevance: { nvda: "Medium", uber: "Low", pgr: "Low", cprt: "Low" },
        note: "Munich is an engineering and integration datapoint, not yet a scaled commercialization one."
      },
      {
        id: "seoul",
        city: "Seoul",
        region: "South Korea",
        geography: "global",
        lat: 37.5665,
        lon: 126.978,
        operators: ["Local OEMs", "Uber"],
        status: "Pilot / structured rollout",
        stage: "pilot",
        regulation: "structured",
        evRelevance: "high",
        avScore: 60,
        evScore: 82,
        regulationScore: 72,
        portfolioScore: 64,
        why: "Important for the EV hardware and software ecosystem, even if large-scale commercial AV density is still early.",
        relevance: { nvda: "Medium", uber: "Low", pgr: "Low", cprt: "Low" },
        note: "Seoul is a watchlist city for how advanced EV ecosystems support later AV deployment."
      }
    ],
    corridors: [
      {
        id: "waymo-sunbelt",
        from: "phoenix",
        to: "austin",
        operator: "Waymo",
        stage: "commercial",
        intensity: 88,
        regulatoryGate: "Low",
        note: "Commercial proof is no longer isolated to one desert launch market."
      },
      {
        id: "waymo-california",
        from: "san-francisco",
        to: "los-angeles",
        operator: "Waymo",
        stage: "expansion",
        intensity: 92,
        regulatoryGate: "Medium",
        note: "California matters because dispatch quality must survive harder traffic, denser roads, and more public scrutiny."
      },
      {
        id: "uber-waymo-east",
        from: "austin",
        to: "atlanta",
        operator: "Uber",
        stage: "commercial",
        intensity: 76,
        regulatoryGate: "Low",
        note: "A platform-led corridor showing whether Uber can keep economics as rollout broadens."
      },
      {
        id: "uber-southeast",
        from: "atlanta",
        to: "miami",
        operator: "Uber",
        stage: "commercial",
        intensity: 69,
        regulatoryGate: "Low",
        note: "Useful for testing whether commercialization extends beyond flagship launch geographies."
      },
      {
        id: "policy-capital",
        from: "austin",
        to: "washington-dc",
        operator: "Uber",
        stage: "expansion",
        intensity: 58,
        regulatoryGate: "High",
        note: "Less about ride volume and more about whether launch momentum survives the policy layer."
      },
      {
        id: "pearl-river-delta",
        from: "shenzhen",
        to: "guangzhou",
        operator: "Pony.ai",
        stage: "commercial",
        intensity: 90,
        regulatoryGate: "Medium",
        note: "One of the best global checks on dense AV dispatch paired with EV manufacturing scale."
      },
      {
        id: "china-north-south",
        from: "guangzhou",
        to: "beijing",
        operator: "Baidu Apollo",
        stage: "commercial",
        intensity: 81,
        regulatoryGate: "Medium",
        note: "Shows whether commercial learning can travel across very different Chinese municipal environments."
      },
      {
        id: "london-dubai",
        from: "london",
        to: "dubai",
        operator: "Uber",
        stage: "expansion",
        intensity: 54,
        regulatoryGate: "High",
        note: "A good portability test for the marketplace model across very different regulatory architectures."
      },
      {
        id: "tokyo-seoul",
        from: "tokyo",
        to: "seoul",
        operator: "Local OEMs",
        stage: "pilot",
        intensity: 42,
        regulatoryGate: "High",
        note: "Still early, but useful for monitoring how advanced EV ecosystems convert into dispatchable AV fleets."
      },
      {
        id: "munich-london",
        from: "munich",
        to: "london",
        operator: "Mobileye",
        stage: "pilot",
        intensity: 39,
        regulatoryGate: "High",
        note: "An engineering-heavy corridor that matters more for architecture portability than near-term volume."
      }
    ],
    clusters: [
      {
        id: "us-west",
        label: "U.S. West",
        lat: 36,
        lon: -119,
        radiusX: 118,
        radiusY: 74,
        av: 87,
        ev: 70,
        regulation: 32,
        portfolio: 89
      },
      {
        id: "sunbelt",
        label: "Sun Belt",
        lat: 31,
        lon: -92,
        radiusX: 130,
        radiusY: 68,
        av: 82,
        ev: 67,
        regulation: 18,
        portfolio: 80
      },
      {
        id: "pearl-river",
        label: "Pearl River Delta",
        lat: 23,
        lon: 113.5,
        radiusX: 98,
        radiusY: 58,
        av: 90,
        ev: 93,
        regulation: 28,
        portfolio: 86
      },
      {
        id: "east-asia",
        label: "North Asia",
        lat: 36,
        lon: 132,
        radiusX: 110,
        radiusY: 64,
        av: 61,
        ev: 82,
        regulation: 46,
        portfolio: 66
      },
      {
        id: "europe-gulf",
        label: "Europe / Gulf",
        lat: 37,
        lon: 18,
        radiusX: 124,
        radiusY: 72,
        av: 64,
        ev: 76,
        regulation: 52,
        portfolio: 70
      }
    ]
  },
  evidence: [
    {
      title: "Waymo paid rides / AV trip growth",
      informs: "NVDA, UBER",
      signal: "Confirms",
      source: "Waymo blog",
      asOf: "May 5 2025",
      what: "A commercialization dataset tracking whether paid rides are becoming repeat behavior rather than pilot marketing.",
      why: "If paid rides keep compounding, the market has to price not just technology readiness but actual operated-mile demand.",
      takeaway: "Paid AV usage is now strong enough to function as a commercialization signal, not just as a technical milestone.",
      risk: "Still concentrated in a limited set of cities, so portability remains the key question."
    },
    {
      title: "AV safety / claims differential",
      informs: "PGR, CPRT",
      signal: "Confirms",
      source: "Waymo + Swiss Re",
      asOf: "Dec 19 2024",
      what: "Comparative incident and claims evidence versus human-driver baselines.",
      why: "Safety is the bridge from thematic excitement to actual compression in personal auto and accident-linked ecosystems.",
      takeaway: "Claims improvement is credible enough to matter to how the shorts should be underwritten over time.",
      risk: "The evidence is operator-specific and may not translate one-for-one across geographies or fleet mixes."
    },
    {
      title: "Shared-AV local-operations cost",
      informs: "UBER, NVDA",
      signal: "Watch",
      source: "Industry operating-model synthesis",
      asOf: "1Q26",
      what: "The local cost stack for autonomous service, including supervision, charging, maintenance, and fleet repositioning.",
      why: "A better commercialization case needs both the software layer and the local ops layer to clear economic thresholds.",
      takeaway: "The software thesis is not enough on its own. Local ops still determine whether AV density clears an economic hurdle.",
      risk: "Cost disclosures remain partial, which keeps the unit-economics debate less auditable than it should be."
    },
    {
      title: "NVIDIA Automotive & Robotics revenue",
      informs: "NVDA",
      signal: "Confirms",
      source: "NVIDIA Q3 FY2026",
      asOf: "Nov 19 2025",
      what: "Segment revenue and platform win evidence that converts optionality into a modelable line item.",
      why: "The thesis strengthens only when AV/robotics moves from narrative to a mix-relevant business.",
      takeaway: "The line item is still small, but it is large enough to support a serious mix argument rather than a pure concept pitch.",
      risk: "It remains small relative to data center, so timing still matters."
    },
    {
      title: "Uber AV commercialization / partner buildout",
      informs: "UBER",
      signal: "Confirms",
      source: "Uber IR / Uber-Waymo partnership update",
      asOf: "Sept 13 2024; monitored into 2025-26",
      what: "Partner launches, city count, and evidence that mixed fleets run through the Uber marketplace.",
      why: "The position works best if Uber retains the commercial interface and becomes the easiest demand layer for AV supply.",
      takeaway: "The platform thesis is now tied to real partner rollout rather than only a hypothetical commercialization path.",
      risk: "Commercial density is still early enough that partner economics could disappoint."
    },
    {
      title: "Progressive underwriting / premium growth",
      informs: "PGR",
      signal: "Mixed",
      source: "Progressive monthly results",
      asOf: "Mar 18 2026",
      what: "Near-term operating evidence on premiums, frequency, and combined ratio.",
      why: "Strong current prints can delay the market repricing, which is why the short is partly about duration rather than immediate operating weakness.",
      takeaway: "This is the main disconfirming near-term dataset because current underwriting remains excellent.",
      risk: "A structurally right short can still be early if near-term underwriting continues to dominate the narrative."
    },
    {
      title: "Copart salvage volume / insurance-linked flows",
      informs: "CPRT",
      signal: "Mixed",
      source: "Copart Q2 FY2026",
      asOf: "Feb 19 2026",
      what: "Salvage inflow and insurer activity that show whether accident-linked supply is still compounding.",
      why: "This is the data most likely to tell us whether the short is early or actually wrong.",
      takeaway: "The evidence is not yet strong enough to declare accident-linked supply structurally broken.",
      risk: "One or two weak quarters are not enough to prove long-run compression."
    }
  ],
  conclusion:
    "The book is built to capture a gradual transfer of value from owned miles to operated miles, pairing compute and commercialization exposures against businesses that rely on persistent human-driver risk and accident-linked activity."
};
