# InsightAnalyst — AI Data Analyst Agent

**Owner / PM:** Tope Badejo, Malden, MA · **Live demo:** https://data-analyst-agent-tope.netlify.app · **Portfolio:** https://tope-badejo-portfolio.netlify.app

Ask questions in plain English — get charts, SQL/Python/R code, and board-ready insights from your data.

## Charter
- **Problem:** Companies in Dec 2026 need AI agents that do real workflow work with human approval, not chatbots.
- **Benchmark:** ChatGPT Advanced Data Analysis / ThoughtSpot Sage / Hex AI — feature/pricing gap: enterprise pricing vs. free-first, low-cost tiers here.
- **Scope:** Working front-end demo with sample data, agent run simulation, approval gate, run-log export, pricing, integrations panel (simulated).
- **Out of scope (next):** Real accounts, live API connections, payments, production data.
- **Cost:** $0 demo build; Netlify hosting. **Timeframe:** Dec 2026 sprint. **Framework:** Agile + PMBOK (charter, scope, schedule, stakeholders, risks).
- **Stakeholders:** Hiring managers (AI/IT PM), SMB & enterprise ops/support/sales/security/data teams.
- **Risks:** Hallucination → grounded answers + approval gate; privacy → sample data only in demo; over-claiming → labeled demo/simulated everywhere.

## Features
- Natural-language questions → charts
- CSV, Excel & warehouse data (demo)
- SQL, Python & R code export
- Forecasting, churn & anomaly detection
- Data-quality checks & caveats
- Scheduled reports & alerts
- Shareable dashboards

## Pricing (free first)
- **Free $0** — 10 analyses/mo, CSV upload
- **Pro $15/mo** — Unlimited, SQL/Python/R export
- **Team $39/mo** — Warehouse connect, scheduled reports

## Integrations (demo/simulated)
Snowflake, BigQuery, Postgres, Excel, Google Sheets, Tableau, Power BI, Slack

## Stack
Python agent design (LangGraph-style orchestration), LLM tool-calling, REST APIs, HTML/CSS/JS demo front end. Interview note: explain workflow, guardrails, approval gate, and what production would add (auth, real APIs, evals, observability).
