# PipelinePilot — AI Sales SDR Agent

**Owner / PM:** Tope Badejo, Malden, MA · **Live demo:** https://sdr-agent-tope.netlify.app · **Portfolio:** https://tope-badejo-portfolio.netlify.app

Find, research and engage qualified prospects with personalized outreach — meetings booked, CRM always updated.

## Charter
- **Problem:** Companies in Dec 2026 need AI agents that do real workflow work with human approval, not chatbots.
- **Benchmark:** 11x / Artisan / Apollo AI — feature/pricing gap: enterprise pricing vs. free-first, low-cost tiers here.
- **Scope:** Working front-end demo with sample data, agent run simulation, approval gate, run-log export, pricing, integrations panel (simulated).
- **Out of scope (next):** Real accounts, live API connections, payments, production data.
- **Cost:** $0 demo build; Netlify hosting. **Timeframe:** Dec 2026 sprint. **Framework:** Agile + PMBOK (charter, scope, schedule, stakeholders, risks).
- **Stakeholders:** Hiring managers (AI/IT PM), SMB & enterprise ops/support/sales/security/data teams.
- **Risks:** Hallucination → grounded answers + approval gate; privacy → sample data only in demo; over-claiming → labeled demo/simulated everywhere.

## Features
- ICP targeting & lead enrichment
- Signal-based personalization (hiring, funding, tech)
- Email + LinkedIn sequences with A/B tests
- Reply classification & objection handling
- Meeting booking with calendar sync
- CRM auto-update & dedupe
- Deliverability guardrails & opt-out compliance

## Pricing (free first)
- **Free $0** — 25 prospects/mo, email drafts
- **Pro $29/mo** — 500 prospects, sequences, CRM sync
- **Team $79/mo** — Multichannel, A/B tests, intent data

## Integrations (demo/simulated)
HubSpot, Salesforce, Apollo, LinkedIn, Gmail, Outlook, Calendly, Slack

## Stack
Python agent design (LangGraph-style orchestration), LLM tool-calling, REST APIs, HTML/CSS/JS demo front end. Interview note: explain workflow, guardrails, approval gate, and what production would add (auth, real APIs, evals, observability).
