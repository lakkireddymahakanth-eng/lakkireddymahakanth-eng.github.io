---
title: "Railwise — Supplier Risk Agents"
summary: "Built a multi-agent supplier-risk application with guardrails and evaluation workflows for procurement analysis."
track: ["ai", "fullstack"]
stack: ["Python", "FastAPI", "Next.js", "TypeScript", "PostgreSQL"]
repo: "https://github.com/lakkireddymahakanth-eng/nebius_hackathon_Siemens_energy"
cover: "/images/projects/railwise.svg"
metrics:
  - { label: "Verified result", value: "TODO: measure and verify" }
role: "Team project. TODO: confirm my contribution with the user."
featured: true
order: 2
date: 2026-12-13
status: "team"
---

## The problem

Procurement teams need to assess risk across a large supplier base. Railwise is a hackathon project that applies specialist AI agents to supplier-risk analysis and presents the workflow through a web application.

## System shape

The project combines a Next.js interface with a FastAPI backend. Its repository includes agent guardrail and evaluation documentation, plus a trust-evaluation workflow.

```mermaid
flowchart LR
  Buyer[Procurement user] --> Web[Next.js application]
  Web --> API[FastAPI]
  API --> Agents[Risk analysis agents]
  Agents --> Guardrails[Agent guardrails]
  Guardrails --> Result[Supplier risk summary]
  Eval[Trust evaluation workflow] -.checks.-> Agents
```

## Team and results

This was built by a team of two. The supplied notes do not identify which components I personally implemented, so this page does not assign individual ownership. The project includes evaluation infrastructure, but measured pass rates, block rates, and latency were not included in the available materials.

## Next steps

Document each contributor's work, run the existing evaluations, and add a recorded demonstration with the resulting measurements.
