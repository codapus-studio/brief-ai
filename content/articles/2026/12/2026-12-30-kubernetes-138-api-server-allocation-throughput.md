---
title: "Kubernetes raises API server write capacity by allocating less memory"
date: "2026-12-30"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Kubernetes contributors report major reductions in control-plane allocations in their new write-throughput analysis. In a benchmark with 10,000 large Pod objects and ten continuous watchers, the healthy write ceiling rose from 3,000 requests per second in v1.37 to 4,800 in v1.38. The authors also describe work to reduce watch reconnect storms and avoid unnecessary copies. That matters for AI platforms with frequent worker and job updates, but the measured limits belong to this particular benchmark, not to every Kubernetes cluster."
evidence: "29 December 2026 Kubernetes SIG API Machinery/SIG Scalability engineering analysis; sustained Pod status patches on a c4d-standard-96 GCE VM; upstream v1.38.0 released 16 December."
source:
  title: "Kubernetes: Scaling API Server Write Throughput by Cutting Allocations"
  url: "https://kubernetes.io/blog/2026/12/29/kubernetes-v1-38-api-server-write-throughput/"
support:
  - title: "Kubernetes scalability resource-size tracking issue"
    url: "https://github.com/kubernetes/kubernetes/issues/134375"
  - title: "Upstream release status"
    url: "https://kubernetes.io/releases/"
---

## A small patch can create a lot of work

An update to a Pod's status still leads the API server through decoding, validation, serialization and change distribution to watchers. Large objects and frequent updates create short-lived allocations. If the garbage collector cannot keep up, increasing storage performance alone will not fix the bottleneck.

In the contributors' benchmark, the approximate healthy write ceilings for v1.36, v1.37 and v1.38 were 1,800, 3,000 and 4,800 QPS. Each used the same specified test VM, stored 10,000 30 KB Pods and sent status patches while ten cluster-wide watchers received updates. The reported p99 patch latency at those ceilings was 98, 97 and 49 ms respectively. The load levels differ, so this is not a same-throughput latency comparison.

## Reliability during bursts

The new watch-cache recovery path can temporarily mark a slow watcher as behind, let it catch up without blocking healthy watchers and rejoin it to the live stream. The write-up reports a hundredfold reduction in watcher terminations after the change. A watcher that falls outside cached history still has to recover.

## Engineering reading

If an agent platform creates many short-lived Kubernetes workers, load-test the controller as well as the pods. Record allocation rate, garbage-collection CPU, reconciliation latency and API watch failures during a burst and after it subsides. These upstream results do not establish which version or feature configuration is available on managed Kubernetes services.
