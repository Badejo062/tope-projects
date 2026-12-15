# OpsMate — Slack AI Ops Agent

**Owner / PM:** Tope Badejo, Malden, MA · **Live demo:** https://slack-ops-agent-tope.netlify.app · **Portfolio:** https://tope-badejo-portfolio.netlify.app

Turn Slack threads into owned, tracked work — summaries, tickets, approvals and follow-ups without leaving the channel.

## Charter
- **Problem:** Companies in Dec 2026 need AI agents that do real workflow work with human approval, not chatbots.
- **Benchmark:** Slack AI / Atlassian Rovo / Glean — feature/pricing gap: enterprise pricing vs. free-first, low-cost tiers here.
- **Scope:** Working front-end demo with sample data, agent run simulation, approval gate, run-log export, pricing, integrations panel (simulated).
- **Out of scope (next):** Real accounts, live API connections, payments, production data.
- **Cost:** $0 demo build; Netlify hosting. **Timeframe:** Dec 2026 sprint. **Framework:** Agile + PMBOK (charter, scope, schedule, stakeholders, risks).
- **Stakeholders:** Hiring managers (AI/IT PM), SMB & enterprise ops/support/sales/security/data teams.
- **Risks:** Hallucination → grounded answers + approval gate; privacy → sample data only in demo; over-claiming → labeled demo/simulated everywhere.

## Features
- Thread summarization with decisions & owners
- Action-item extraction → Jira, Asana, ServiceNow (demo sync)
- Approval workflows in-channel
- Daily standup & weekly digest
- Knowledge search across channels/docs
- Escalation & SLA nudges
- Audit trail for every agent action

## Pricing (free first)
- **Free $0** — 1 workspace, 100 agent runs/mo, summaries
- **Pro $9/user/mo** — Unlimited summaries, Jira/ServiceNow sync, approvals
- **Team $19/user/mo** — Multi-workspace, audit log, custom workflows

## Integrations (demo/simulated)
Slack, Jira, ServiceNow, Confluence, Google Drive, GitHub, PagerDuty, Zoom

## Stack
Python agent design (LangGraph-style orchestration), LLM tool-calling, REST APIs, HTML/CSS/JS demo front end. Interview note: explain workflow, guardrails, approval gate, and what production would add (auth, real APIs, evals, observability).
