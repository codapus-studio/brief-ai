---
title: "Grab stages configuration changes before full rollout"
date: "2026-12-28"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Grab engineers describe a progressive delivery system for configuration changes, where a schema-valid value can still cause an outage. A deterministic user cohort receives the change first, health checks guide the next stage, and rollback restores a stored configuration snapshot. Missing health evidence prevents automatic progression. The experience is relevant to AI platforms shipping prompts, model routing rules or feature flags, even though Grab tested its general configuration platform rather than those specific AI workloads."
evidence: "23 December 2026 original engineering case study by Ram Dilip Pradhan and Feng Cheng; reported implementation and adoption, not an AI-specific benchmark."
source:
  title: "Ram Dilip Pradhan and Feng Cheng: How Grab built canary rollouts"
  url: "https://engineering.grab.com/canary-rollout"
support:
  - title: "Kubernetes Gateway API: HTTP routing"
    url: "https://gateway-api.sigs.k8s.io/guides/http-routing/"
---

## Configuration is a production change

Grab's configuration platform manages about 24,000 active configurations and sees roughly 634 changes per day. Previously, a valid approved change went directly to its entire intended audience. The new system assigns users consistently to cohorts using a hash of their identity, then exposes the change in stages. This avoids switching a user's configuration between requests.

The workflow database records the intended and prior snapshots plus the evidence used for decisions. A separate publisher reports what is actually served. Each intermediate phase is computed from the original snapshots rather than from the preceding intermediate state. That makes retries and rollback easier to reason about.

## Evidence before promotion

The engine pauses automatic progression when monitoring data is missing. An operator can explicitly override with an audited reason. The team found that about 92% of eligible changes still skipped canary rollout; 19% of the opt-out responses cited a lack of relevant metrics. The system currently checks overall health, so a bad small cohort may be hidden by aggregate traffic.

## Engineering exercise

For a prompt or model-routing change, keep the old and new revisions immutable. Assign test traffic to a stable cohort and compare accepted-answer rate, cost and latency against a control. Simulate a missing metric and a failure after publishing but before recording completion. A rollback of configuration does not undo external actions already performed by an agent.
