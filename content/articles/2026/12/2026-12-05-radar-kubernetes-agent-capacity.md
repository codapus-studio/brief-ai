---
title: "Ready Kubernetes Pods can still leave an agent with nowhere to run"
date: "2026-12-05"
importance: B
editorialType: Engineering
topic: AI
summary: "Radar’s Kubernetes walkthrough shows two ready worker Pods and unused actor slots, yet no worker with enough spare resources to place another agent. It also shows how an actor killed at its memory limit can be traced back to the kagent revision that started it. That is a useful distinction for platform teams: Pod readiness, schedulable capacity and session health are separate signals. The walkthrough uses a vendor demo cluster, so it illustrates the diagnostic rather than measuring production effectiveness."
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
