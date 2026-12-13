---
title: "Wikipedia Edits Streaming Pipeline"
summary: "Real-time pipeline: Wikimedia SSE events through Redpanda and Bytewax into ClickHouse, with a dead-letter queue, spike alerts and Grafana."
track: ["data"]
stack: ["Python", "Redpanda (Kafka)", "Bytewax", "ClickHouse", "Grafana", "Prometheus", "Docker Compose"]
repo: "https://github.com/lakkireddymahakanth-eng/wiki-edits-streaming"
cover: "/images/projects/wiki-edits-streaming.svg"
metrics:
  - { label: "Delivery semantics", value: "At-least-once + idempotent sink" }
  - { label: "Container memory budget", value: "3.7 GiB" }
  - { label: "Monthly cost", value: "€0" }
  - { label: "Throughput / lag", value: "TODO: measure on a live run" }
role: "Solo project: producer, stream processing, ClickHouse schema, infrastructure, dashboards, tests and docs."
featured: false
order: 7
date: 2026-12-13
status: "evaluation"
---

## Problem

Batch pipelines answer yesterday's questions. This project makes streaming concerns visible end to end: reconnects, bad events, duplicates, windows, lag and alerting.

## What I built

- **Producer:** consumes the public Wikimedia `recentchange` SSE feed, with reconnect/backoff and resume. It validates each event against JSON Schema and routes invalid payloads to a dead-letter topic.
- **Broker:** Redpanda, a single Kafka-compatible broker for a laptop-sized stack.
- **Processing:** Bytewax windowed aggregations, plus a rolling z-score spike detector that publishes to a `wiki.alerts` topic.
- **Sink:** ClickHouse `ReplacingMergeTree` keyed on event ID, so at-least-once delivery still yields deduplicated analytics. A replay script checks idempotency.
- **Observability:** Prometheus metrics (events/s, errors, reconnects, consumer lag) and a provisioned Grafana dashboard.

## Limitations

This is a single-broker, single-node development topology. Throughput, lag and memory figures will be published after a measured live run.
