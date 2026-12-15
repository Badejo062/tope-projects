# ResolveAI — AI Customer Support Agent

**Owner / PM:** Tope Badejo, Malden, MA · **Live demo:** https://support-agent-tope.netlify.app · **Portfolio:** https://tope-badejo-portfolio.netlify.app

Resolve tickets instantly with grounded answers, human handoff, and CSAT tracking — across chat, email and voice.

## Charter
- **Problem:** Companies in Dec 2026 need AI agents that do real workflow work with human approval, not chatbots.
- **Benchmark:** Intercom Fin / Zendesk AI / Ada — feature/pricing gap: enterprise pricing vs. free-first, low-cost tiers here.
- **Scope:** Working front-end demo with sample data, agent run simulation, approval gate, run-log export, pricing, integrations panel (simulated).
- **Out of scope (next):** Real accounts, live API connections, payments, production data.
- **Cost:** $0 demo build; Netlify hosting. **Timeframe:** Dec 2026 sprint. **Framework:** Agile + PMBOK (charter, scope, schedule, stakeholders, risks).
- **Stakeholders:** Hiring managers (AI/IT PM), SMB & enterprise ops/support/sales/security/data teams.
- **Risks:** Hallucination → grounded answers + approval gate; privacy → sample data only in demo; over-claiming → labeled demo/simulated everywhere.

## Features
- Grounded answers from help center & policies
- Order, billing & account lookups (demo data)
- Sentiment-aware escalation to humans
- Multilingual chat, email & voice
- CSAT + QA scoring on every conversation
- Macros, tags & auto-triage
- Analytics: deflection, themes, gaps

## Pricing (free first)
- **Free $0** — 50 resolutions/mo, chat widget
- **Pro $19/mo** — 500 resolutions, email + chat, CSAT
- **Team $49/mo** — Voice, multilingual, CRM sync, QA

## Integrations (demo/simulated)
Zendesk, Intercom, Salesforce, HubSpot, Shopify, Stripe, Slack, Twilio

## Stack
Python agent design (LangGraph-style orchestration), LLM tool-calling, REST APIs, HTML/CSS/JS demo front end. Interview note: explain workflow, guardrails, approval gate, and what production would add (auth, real APIs, evals, observability).
