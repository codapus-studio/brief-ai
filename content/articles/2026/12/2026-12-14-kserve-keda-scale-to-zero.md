---
title: "KServe gives LLMInferenceService a direct KEDA scaling path"
date: "2026-12-14"
importance: C
editorialType: Engineering
topic: AI
summary: "KServe v0.21 lets operators define KEDA triggers directly for an LLMInferenceService without going through the Workload Variant Autoscaler. It also permits an idle replica count of zero in both paths. This makes the choice of metric part of the rollout. A measured empty queue, an unavailable metric and the first request after a cold start are three separate cases to test."
seoDescription: "KServe v0.21 lets operators define KEDA triggers directly for an LLMInferenceService without going through the Workload Variant Autoscaler."
evidence: "Dated engineering reading, 4 November; configuration documented by the project, not a cold-start benchmark."
source:
  title: "KServe · v0.21 release guide"
  url: "https://kserve.github.io/website/blog/kserve-0.21-release"
---

The KServe controller creates a KEDA ScaledObject from the triggers you define. The guide says the direct and mediated modes are mutually exclusive, and prefill and decode must use the same mode if split.

## Engineering reading

Run a staging test with measured zero, a metric outage and then a new request after scale-to-zero. Check which states are observable and how long recovery takes. Confirm what happens on telemetry failure rather than assuming it is safe to remove capacity.
