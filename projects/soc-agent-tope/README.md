# ShieldSOC — AI Security SOC Agent

**Owner / PM:** Tope Badejo, Malden, MA · **Live demo:** https://soc-agent-tope.netlify.app · **Portfolio:** https://tope-badejo-portfolio.netlify.app

Triage alerts, investigate incidents and draft response actions — analyst-approved, audit-ready, MITRE-mapped.

## Charter
- **Problem:** Companies in Dec 2026 need AI agents that do real workflow work with human approval, not chatbots.
- **Benchmark:** Microsoft Security Copilot / CrowdStrike Charlotte AI / Splunk AI — feature/pricing gap: enterprise pricing vs. free-first, low-cost tiers here.
- **Scope:** Working front-end demo with sample data, agent run simulation, approval gate, run-log export, pricing, integrations panel (simulated).
- **Out of scope (next):** Real accounts, live API connections, payments, production data.
- **Cost:** $0 demo build; Netlify hosting. **Timeframe:** Dec 2026 sprint. **Framework:** Agile + PMBOK (charter, scope, schedule, stakeholders, risks).
- **Stakeholders:** Hiring managers (AI/IT PM), SMB & enterprise ops/support/sales/security/data teams.
- **Risks:** Hallucination → grounded answers + approval gate; privacy → sample data only in demo; over-claiming → labeled demo/simulated everywhere.

## Features
- Alert triage & false-positive reduction
- Incident timeline & entity graph
- MITRE ATT&CK mapping
- Containment proposals with approval gates
- Nessus vulnerability prioritization
- Threat-intel enrichment
- Executive & audit-ready reporting

## Pricing (free first)
- **Free $0** — 100 alerts/mo, triage summaries
- **Pro $49/mo** — Investigation, MITRE mapping, reports
- **Team $99/mo** — SOAR actions, multi-tenant, SLA

## Integrations (demo/simulated)
Splunk, CrowdStrike, Microsoft Sentinel, Okta, Entra ID, ServiceNow, Tenable Nessus, Slack

## Stack
Python agent design (LangGraph-style orchestration), LLM tool-calling, REST APIs, HTML/CSS/JS demo front end. Interview note: explain workflow, guardrails, approval gate, and what production would add (auth, real APIs, evals, observability).
