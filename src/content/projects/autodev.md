---
title: "autodev — RL Coding Agent"
summary: "Built a sandboxed coding agent that uses test feedback and reward signals to improve generated code."
track: ["ai", "ml"]
stack: ["Python", "Docker", "pytest", "Reinforcement learning"]
repo: "https://github.com/lakkireddymahakanth-eng/Reinforcement-Learning-Coding-Agent"
cover: "/images/projects/autodev.svg"
metrics:
  - { label: "Verified result", value: "TODO: measure and verify" }
role: "Project implementation; see the repository for the current contribution details."
featured: true
order: 1
date: 2026-12-13
status: "evaluation"
---

## The problem

Code generation agents can produce patches that look plausible while failing hidden requirements. A useful coding agent needs a way to execute changes safely and receive a meaningful signal about whether the result works.

## Approach

The project, named `autodev`, brings together a local coding agent, a Docker sandbox, a pytest gate, and an environment/reward loop. Hidden tests are used to probe reward hacking beyond the visible test suite.

```mermaid
flowchart LR
  Goal[Task] --> Agent[autodev agent]
  Agent --> Patch[Code patch]
  Patch --> Sandbox[Docker sandbox]
  Sandbox --> Tests[Visible and hidden tests]
  Tests --> Reward[Reward signal]
  Reward --> Agent
```

## Evaluation status

The repository notes explicitly say that no GRPO-trained model or measured model results are claimed yet. This case study therefore describes the system design without presenting unverified pass rates. The next step is to publish a reproducible baseline split into visible-test and hidden-test outcomes.

## Trade-offs and next steps

- A local sandbox keeps execution under the developer's control, while adding setup requirements for contributors.
- Hidden tests give a stronger reward signal, but they must remain isolated from the agent to be meaningful.
- Publish measured baseline results and a short run demonstration when those are available.
