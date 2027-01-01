---
title: "Running shared MCP memory as a Kubernetes platform service"
date: "2027-01-01"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "A ClickHouse engineer describes how to move a shared agent memory and code-indexing service from a laptop to Kubernetes. The design keeps request-handling replicas stateless, uses storage-backed leases for single-writer maintenance and migrations, and checks configuration consistency before accepting traffic. Expensive compiler-backed indexing can run separately from interactive calls. It is an implementation account rather than a quantified scalability benchmark, but offers useful design decisions for operating shared agent services."
evidence: "29 December 2026 CNCF engineering article by Mohammad Lareb Zafar, ClickHouse core database engineer and creator of ClickHouse Loom; practitioner-reported design, not an independent production load test."
source:
  title: "Running shared MCP memory for coding agents on Kubernetes: Stateless replicas, lease coordination, and guardrails"
  url: "https://www.cncf.io/blog/2026/12/29/running-shared-mcp-memory-for-coding-agents-on-kubernetes-stateless-replicas-lease-coordination-and-guardrails/"
support:
  - title: "Kubernetes lease concepts"
    url: "https://kubernetes.io/docs/concepts/architecture/leases/"
---

## From local plugin to a service

Once many engineers and CI agents use the same memory server, rolling updates, conflicting indexing jobs and authorization become platform concerns. The implementation uses interchangeable request replicas backed by shared storage, with lease-coordinated maintenance and separate workers for expensive compilation and indexing.

A configuration fingerprint protects against replicas using different embedding settings or signing secrets. A mismatch prevents that replica from serving. Request IDs connect tool activity to traces and database work.

## The design trade-off

The rate limiter divides its steady refill rate by the observed replica count, updated through heartbeats. It retains a full burst allowance per replica to avoid excessive rejection under uneven traffic. This is not a strict global burst cap: scaling and stale membership can temporarily change the aggregate allowance.

Leases coordinate ownership but do not by themselves undo work or prevent a stale owner from completing an external operation. Check the actual fencing and idempotency behaviour where that matters.

## Engineering reading

Try a rolling update of two replicas while one background worker is busy. Test session continuity, stale configuration, tool permissions and whether throttling behaves as expected after scaling. Correlate an individual slow call with database duration instead of measuring only ingress response times.
