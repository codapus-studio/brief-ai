---
title: "Agent Substrate keeps dormant agent state outside the Kubernetes control plane"
date: "2026-12-26"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Abdel Sghiouar explains a Kubernetes-based runtime that avoids creating a new Pod for every agent session. Kubernetes manages pools of warm workers, while PostgreSQL stores the more frequently changing actor state and assignments. A suspended agent can resume on a worker from a saved sandbox snapshot. The design is particularly useful for understanding how to separate infrastructure reconciliation from application-level scheduling, but snapshot restoration is not the same as guaranteeing that all external actions happened exactly once."
evidence: "21 December 2026 CNCF Ambassador post with project architecture, local demonstration and project-reported benchmark; CNCF Sandbox project, not independent production validation."
source:
  title: "Abdel Sghiouar: Beyond one Pod per Agent: Inside Agent Substrate on Kubernetes"
  url: "https://www.cncf.io/blog/2026/12/21/beyond-one-pod-per-agent-inside-agent-substrate-on-kubernetes/"
support:
  - title: "Agent Substrate source and documentation"
    url: "https://github.com/agent-substrate/substrate"
---

## Separate the two control planes

Agent Substrate uses Kubernetes custom resources to describe worker capacity and sandbox configuration. An actor API backed by PostgreSQL takes care of the individual agent sessions. Creating an actor registers suspended state rather than asking Kubernetes to create a Pod.

When a request arrives, the runtime assigns an available worker and restores a snapshot. The project supports gVisor or microVM isolation, actor-specific identities and an egress policy boundary. Its example uses an application counter to demonstrate continuity when a sandbox is suspended and moved to another worker.

## Recovery is a policy choice

The default suspension path uploads snapshots asynchronously after saving them locally. A node failure before upload has different consequences from a completed durable checkpoint. A synchronous suspension mode is available where that trade-off is unacceptable. In-memory snapshots also depend on compatible sandbox runtime versions; a runtime upgrade can require a filesystem-based restart.

## Engineering reading

Run the counter example in a disposable local cluster and compare a normal suspend/resume with a worker loss before the durable checkpoint. Decide which state must survive, how to detect stale state, and what happens if an external operation completed just before the process was interrupted. The article's sub-second activation result is a project benchmark, not an end-to-end agent reliability guarantee.
