---
title: "SunPath AI — Solar Sales Co-pilot"
summary: "Designed a solar sales co-pilot with lead follow-up workflows, consent handling, and a full stack application."
track: ["ai", "fullstack"]
stack: ["Next.js", "TypeScript", "FastAPI", "PostgreSQL"]
repo: "https://github.com/lakkireddymahakanth-eng/rienco"
cover: "/images/projects/sunpath.svg"
metrics:
  - { label: "Verified result", value: "TODO: measure and verify" }
role: "Project implementation; the supplied notes do not identify individual contributions."
featured: false
order: 4
date: 2026-12-13
status: "active"
---

## The problem

Solar sales teams need to follow up with leads consistently while respecting customer consent and keeping track of outreach. SunPath AI explores a co-pilot for that workflow.

## Product and architecture

The documented product areas include GDPR consent, a follow-up sequence engine, lead-risk scoring, and a discount engine. The application uses a Next.js frontend and FastAPI backend, with PostgreSQL as the data store.

```mermaid
flowchart LR
  Rep[Sales representative] --> Web[Next.js app]
  Web --> API[FastAPI]
  API --> DB[(PostgreSQL)]
  API --> Consent[Consent and sequence logic]
  Consent --> Rep
```

## Next steps

The repository notes identify README, CI, seed-data, and demonstration work as open items. No live demo or measured business outcome is claimed here.
