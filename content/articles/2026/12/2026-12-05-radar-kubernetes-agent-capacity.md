---
title: "Ready Kubernetes Pods can still leave an agent with nowhere to run"
date: "2026-12-05"
importance: B
editorialType: Engineering
topic: AI
summary: "Radar shows how you can have two ready worker Pods and unused slots, yet nowhere with enough spare resources to run a new agent. The walkthrough also links a worker that hit its memory limit to the kagent revision that started it. That makes a good case for tracking placement failures and session health separately from Pod readiness. It is an example on a vendor test cluster, not a production benchmark."
seoDescription: "Radar’s Kubernetes demo shows how workers can be ready but unable to place more agents, and connects a crashed actor to its agent revision."
evidence: "Engineering reading · 4 December vendor walkthrough on a test cluster; no production benchmark."
source:
  title: "Roy Libman, Radar: AI agents on Kubernetes"
  url: "https://radarhq.io/blog/ai-agents-on-kubernetes"
support:
  - title: "Kubernetes SIG Apps: CI runner sandbox example"
    url: "https://github.com/kubernetes-sigs/agent-sandbox/tree/v1.0.12/examples/ci-runner-sandbox"
---

## What to put on a dashboard

Separate worker readiness, placement rejects, and terminal actor states. Carry the originating agent and revision into runtime telemetry so an operator can distinguish a deployment problem from one failing session. For disposable job workers, the linked upstream example illustrates how the sandbox can still be cleaned up if its original client exits.
