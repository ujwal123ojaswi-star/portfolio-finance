import type { Project } from '@/types'

export const projects: Project[] = [
  {
    id: 'statutory-gaap-reporting',
    title: 'Statutory-to-GAAP & Related-Party Reporting (Health Insurer)',
    description:
      'Quarter-end reporting package for an illustrative health insurer (Harbor Health Plan, Inc.) with wholly owned affiliates and venture fund investments: fund roll-forwards, intercompany confirmations, a related-party disclosure exhibit, and a statutory (NAIC SAP) to US GAAP reconciliation. Synthetic data in $000s as of 30 Sep 2026; interactive demo plus a companion Excel model with live formulas.',
    bullets: [
      'Reconciled $2.10B statutory surplus to $2.21B US GAAP equity across 8 basis differences (non-admitted assets, unaudited fund interests under SSAP 48, bonds at amortized cost vs. AFS fair value through AOCI, and the related deferred tax), plus a statutory-to-GAAP net income bridge.',
      'Rolled forward 4 venture fund LP interests (capital calls, distributions, fair-value changes, unfunded commitments) and tied each to its GP capital account statement.',
      'Built a related-party transaction log with intercompany confirmations and a disclosure exhibit with a materiality test (SSAP 25 / ASC 850), backed by 6 control checks with two planted exceptions to show the review workflow.',
    ],
    stack: ['Excel', 'Statutory Accounting (NAIC SAP)', 'US GAAP', 'JavaScript'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/statutory-gaap-reporting',
    demoUrl: 'https://statutory-gaap-demo.vercel.app',
    metrics: [
      { label: 'Statutory surplus to US GAAP equity', value: 2.21, max: 2.5, displayValue: '$2.10B to $2.21B' },
      { label: 'Basis differences reconciled', value: 8, max: 8, displayValue: '8' },
    ],
  },
  {
    id: 'fixed-income-analytics',
    title: 'Fixed Income Analytics — Bond Pricing, Duration & Convexity',
    description:
      'Bond pricing, YTM solving, duration/convexity, and yield curve analysis built on real, live public US Treasury par yield data — including the real 2022-2023 curve inversion and its normalization through 2026.',
    bullets: [
      'Priced bonds from first principles and solved for YTM via root-finding (validated with a round-trip test: price → solve YTM → recover the original yield to within 0.0001bp).',
      'Computed duration and convexity numerically via finite differences on the pricing function itself, then stress-tested 4 benchmark bonds and a hypothetical portfolio against ±50/100/200bp yield shifts, showing how much convexity improves the estimate over duration alone.',
    ],
    stack: ['Python', 'Fixed Income', 'Excel', 'scipy'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/fixed-income-analytics',
    demoUrl: 'https://fixed-income-demo.vercel.app',
    metrics: [
      { label: 'YTM Solver Round-Trip Error', value: 0, max: 1, displayValue: '0.0000 bp' },
    ],
  },
  {
    id: 'custodian-reconciliation-analytics',
    title: 'Investment Operations Reconciliation & NAV Platform',
    description:
      'Investment operations platform (evolved from a custodian reconciliation project) reconciling a firm’s internal fixed-income book of record against a separately generated custodian bank statement, extended with NAV/AUM impact scoring per account, drift/rebalance analysis against a target allocation, ML-based cash-flow anomaly detection, a verified detection-accuracy metric, and a DuckDB-backed natural-language query assistant. Self-directed project on synthetic data modeled after realistic custodian-reconciliation workflows, not a claim of professional back-office experience.',
    bullets: [
      'Independently matched 82 positions ($542.5M market value) between book of record and custodian statement via an outer merge, then verified detection against the actual injected-break ground truth (not just internal merge-vs-log consistency): 100% precision and 100% recall across all 19 truly injected exceptions, plus 100% root-cause classification accuracy.',
      'Added a 5-account dimension the base project didn’t have and tied every open break to its real NAV dollar impact: $9.22M in open breaks = 169.98 bps of total AUM, ranging from 0.56 bps (Core Fixed Income Fund) to 770.93 bps (Insurance General Account) — per-account dollars validated to sum back to the $9.22M headline exactly.',
      'Built a drift/rebalance engine comparing actual sector and duration-bucket weights against a target core-plus allocation: flagged 4 of 5 sectors and 2 of 4 duration buckets beyond a 3-percentage-point threshold (Corporate HY +7.30pp overweight, Municipal -10.32pp underweight) and generated concrete rebalancing trades (SELL $71.1M across 7 named positions, BUY $84.5M into the underweight sectors).',
      'Constructed a 261-business-day daily cash-flow series from the book’s real coupon schedule, injected 6 known synthetic anomalies, and scored scikit-learn’s IsolationForest (100% precision/recall, 0 false positives) against a robust median/MAD z-score baseline (85.71% precision — one false positive on a legitimate high-volume coupon day) against that ground truth, not asserted.',
      'Migrated the data layer to DuckDB and shipped a validated, read-only natural-language-to-SQL analyst assistant (deterministic template-based translation, disclosed as a rule-based fallback since no LLM API key was available in the build environment): the validator correctly rejected all 16 adversarial injection/privilege-escalation inputs tested, and 9 of 10 curated analyst questions executed for real against the database.',
    ],
    stack: ['Python', 'DuckDB', 'scikit-learn', 'SQL', 'Excel'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/custodian-reconciliation-analytics',
    demoUrl: 'https://custodian-reconciliation-demo.vercel.app',
    metrics: [
      { label: 'Reconciliation exception rate', value: 23.17, max: 100, displayValue: '23.17%' },
      { label: 'Open-break NAV impact', value: 169.98, max: 300, displayValue: '169.98 bps of AUM' },
      { label: 'Detection precision / recall vs. ground truth', value: 100, max: 100, displayValue: '100% / 100% (19/19, verified)' },
    ],
  },
  {
    id: 'gl-close-analytics',
    title: 'General Ledger Close & Journal Entry Analytics',
    description:
      'A synthetic FY2025 general ledger (5,955 journal entries, 12,068 lines across 33 accounts) with three kinds of anomalies injected programmatically and ground truth recorded at injection time, then detected using real, standard audit techniques — Benford’s Law, journal-entry testing, trial balance reconciliation, accrual/deferred-revenue roll-forwards, and financial statements built from real T-account roll-ups. Self-directed project on synthetic data (no real company’s general ledger is public) applying real audit/accounting methodology, not a claim of professional audit or controllership experience.',
    bullets: [
      'Ran Benford’s Law (chi-square + Nigrini’s MAD) on the leading-digit distribution of every journal-entry amount: the clean population sits at MAD 0.00750 (acceptable conformity), while isolating the Manual-Adjusting entries — where injected round-dollar anomalies were concentrated — pushes MAD to 0.03476 (nonconformity), a real, honestly-measured ~4.6x divergence.',
      'Built duplicate-entry detection (account/amount/date matching, scored at the duplicate-group level against 26 injected duplicate pairs): 91.23% precision, 100% recall, F1 0.954, with the handful of false positives being genuine coincidental collisions among 12,010 groups, not injection.',
      'Built round-dollar-bias and unusual-timing detectors and showed why real audit practice scopes journal-entry testing to non-standard/manual entries: naive whole-ledger flagging manages only 38.95%/32.79% precision (diluted by legitimate recurring round amounts and small natural early/late noise), while scoping the identical rule to Manual-Adjusting entries lifts precision to 74.29% and 100.00% respectively — both at 100% recall against ground truth.',
      'Proved the trial balance balances exactly ($116,411,506.53 debits = credits) and built 3 accrual/deferred-revenue roll-forwards (Accrued Payroll, Accrued Utilities, Deferred Revenue) that reconcile to the GL for all 12 months, then generated the Income Statement and Balance Sheet directly from T-account roll-ups (Assets = Liabilities + Equity verified) and a full ratio suite (62.29% gross margin, 22.36% net margin, 3.33 current ratio, 0.41 debt-to-equity).',
    ],
    stack: ['Python', 'pandas', 'scipy', 'Excel', 'Audit Analytics'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/gl-close-analytics',
    demoUrl: 'https://gl-close-demo.vercel.app',
    metrics: [
      { label: 'Benford MAD (full pop. vs. Manual-Adjusting)', value: 0.0075, max: 0.05, displayValue: '0.0075 vs. 0.0348' },
      { label: 'Duplicate detection precision / recall', value: 100, max: 100, displayValue: '91.23% / 100% (vs. ground truth)' },
      { label: 'Trial balance', value: 100, max: 100, displayValue: 'Balanced to the cent' },
    ],
  },
  {
    id: 'dcf-valuation-comps',
    title: 'DCF & Comparable Company Analysis — Starbucks (SBUX)',
    description:
      'Discounted cash flow and comparable company analysis built entirely on real, live-pulled market data — historical financials, beta, Treasury yield, and peer trading multiples, not synthetic inputs.',
    bullets: [
      'Computed WACC from CAPM (real beta, live 10-year Treasury yield) and projected 5-year free cash flow, cross-checking Gordon Growth and exit-multiple terminal value methods against a live 5-peer comps set.',
      'Delivered a full sensitivity grid (WACC × terminal growth, WACC × exit multiple) and a football-field valuation summary comparing DCF and comps ranges against the current market price.',
    ],
    stack: ['Python', 'yfinance', 'DCF Modeling', 'Excel'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/dcf-valuation-comps',
    demoUrl: 'https://dcf-comps-demo.vercel.app',
    metrics: [
      { label: 'WACC', value: 8.16, max: 15, displayValue: '8.16%' },
    ],
  },
  {
    id: 'fpa-budget-forecast',
    title: 'FP&A: Budget vs Actual & Rolling Forecast',
    description:
      '3 years of monthly Budget vs Actual data across 3 product lines and 3 opex departments, with price/volume variance decomposition, an operating income bridge, and a driver-based rolling 12-month forecast.',
    bullets: [
      'Decomposed revenue variance into price and volume effects (exact bridge) and built a full FY operating income bridge from Budget to Actual across 3 product lines and 3 departments.',
      'Built a driver-based rolling forecast with Best/Base/Worst scenarios, back-tested against a prior fiscal year for a real forecast-accuracy figure (12% MAPE) rather than an untested method.',
    ],
    stack: ['Python', 'Excel', 'FP&A', 'Variance Analysis'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/fpa-budget-forecast',
    demoUrl: 'https://fpa-forecast-demo.vercel.app',
    metrics: [
      { label: 'Revenue Attainment (FY25)', value: 98.2, max: 100, displayValue: '98.2%' },
    ],
  },
  {
    id: 'walget-retail-profitability',
    title: 'Retail Profitability Analysis (Walmart vs Target)',
    description:
      'Analyzed 18 years (2008-2026) of Walmart and Target SEC filings and FRED macro data to compare gross- and operating-margin durability across cost-leadership and differentiation strategies through demand and inflation shocks.',
    bullets: [
      'Computed gross- and operating-margin volatility (std. dev.) across 144 company-quarters from a DuckDB + dbt warehouse: Target runs higher average margins, but Walmart’s are structurally steadier — 3.8x lower gross-margin volatility and 2.2x lower operating-margin volatility than Target.',
      'Delivered the analysis as an interactive dashboard for non-technical stakeholders, with automated data-quality checks (not-null, uniqueness, referential integrity, accepted-range on margins) ensuring reliable underlying numbers.',
    ],
    stack: ['Python', 'DuckDB', 'dbt', 'Streamlit'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/retail-profitability-pipeline',
    demoUrl: 'https://retail-profitability-demo.vercel.app',
    metrics: [
      { label: 'Margin volatility (TGT vs WMT, gross)', value: 3.8, max: 5, displayValue: '3.8x higher at TGT' },
    ],
  },
  {
    id: 'portfolio-optimization',
    title: 'Portfolio Optimization (Modern Portfolio Theory)',
    description:
      'Markowitz efficient-frontier optimizer over a 10-asset basket, using 5 years of real historical prices pulled live via yfinance.',
    bullets: [
      'Ran a 6,000-portfolio Monte Carlo simulation and solved the efficient frontier via constrained optimization (SciPy SLSQP), identifying a max-Sharpe portfolio at Sharpe 1.24.',
      'Compared Max Sharpe, Min Volatility, and Equal Weight allocations with correlation and cumulative-return analysis across the basket.',
    ],
    stack: ['Python', 'SciPy', 'yfinance', 'Streamlit'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/portfolio-optimization',
    demoUrl: 'https://portfolio-opt-demo.vercel.app',
    metrics: [
      { label: 'Best Sharpe ratio', value: 1.24, displayValue: '1.24' },
    ],
  },
  {
    id: 'credit-risk-scoring',
    title: 'Credit Risk Scoring — Default Prediction (UCI Credit Card Clients)',
    description:
      'Credit-risk scorecard on 30,000 real Taiwanese credit card accounts (UCI "Default of Credit Card Clients" dataset) — feature-engineered utilization, payment-coverage, and delinquency-history signals, validated with the metrics a retail bank’s risk team actually uses.',
    bullets: [
      'Engineered 20 behavioral features from repayment-status history and 6 months of bill/payment amounts (utilization ratios, payment-to-bill coverage, delinquency streaks) instead of feeding raw columns into the model; trained logistic regression and a sample-weighted gradient boosting model against the 22.1% default rate.',
      'Validated with real scorecard metrics — ROC-AUC 0.777, Gini coefficient 0.555, KS statistic 0.417 — and a risk-decile loss-concentration analysis showing the riskiest 10% of borrowers account for 31.2% of all defaults (69.1% default rate vs. a 22.1% portfolio average), plus a calibration check confirming the score is well rank-ordered.',
    ],
    stack: ['Python', 'Scikit-Learn', 'Gradient Boosting', 'Credit Risk Analytics'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/credit-risk-scoring',
    demoUrl: 'https://credit-risk-demo-six.vercel.app',
    metrics: [
      { label: 'ROC-AUC (Gradient Boosting)', value: 0.777, max: 1, displayValue: '0.777' },
      { label: 'Top-decile default capture', value: 31.2, max: 100, displayValue: '31.2%' },
    ],
  },
  {
    id: 'sec-filing-rag',
    title: 'SEC Filing RAG Assistant',
    description:
      'Retrieval-augmented Q&A over SEC 10-K filings, answering plain-English questions with citations to the exact filing passages.',
    bullets: [
      'Built a DuckDB vector store over embedded 10-K chunks, retrieving top-k passages by cosine similarity for grounded, cited answers.',
      'Structured risk-factor extraction and side-by-side company comparison across filings, with the model instructed to refuse when the filings don’t support an answer.',
    ],
    stack: ['Python', 'DuckDB', 'RAG', 'Streamlit', 'Gemini'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/sec-filing-rag',
    demoUrl: 'https://sec-filing-rag-hgkkrmujxdkjrwcjfzrvd9.streamlit.app/',
  },
  {
    id: 'supply-chain-ariba-analytics',
    title: 'Supply Chain & Procurement Analytics (SAP Ariba-Modeled)',
    description:
      'Procurement analytics on data modeled after SAP Ariba’s real data structures (Supplier Master, Purchase Orders, Invoices, Sourcing Events, Contracts) — 45 suppliers, 1,106 POs/invoices across 24 months, 14 sourcing events.',
    bullets: [
      'Built a three-way match engine comparing PO vs. invoiced price/quantity across 1,106 PO↔invoice pairs, flagging 85 exceptions (7.69% exception rate) representing $882,620 in invoice value above the matching PO amount.',
      'Identified $131.1M (46.2%) of PO spend as maverick (off-contract), and built a supplier risk & performance scorecard classifying suppliers into Low Risk / Watch / High Risk tiers.',
      'Tracked 14 sourcing events realizing $2.73M in savings (11.5% average), and built ABC/Pareto spend analysis by category and supplier, delivered as a buyer-ready Excel workbook alongside a live dashboard.',
    ],
    stack: ['Python', 'SAP Ariba', 'Procurement Analytics', 'Excel'],
    githubUrl: 'https://github.com/ujwal123ojaswi-star/supply-chain-ariba-analytics',
    demoUrl: 'https://ariba-analytics-demo.vercel.app',
    metrics: [
      { label: 'Sourcing savings realized', value: 2731213, max: 24779490, displayValue: '$2.73M (11.5%)' },
    ],
  },
]
