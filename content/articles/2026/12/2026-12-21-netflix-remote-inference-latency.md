---
title: "Why Netflix’s remote inference latency wasn’t mainly a network problem"
date: "2026-12-21"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Netflix describes moving inference out of the application process while keeping model and workflow deployments under a shared control plane. In a replay of one recommendation workload, the network hop added about 2 milliseconds to a 681-millisecond median for remote inference. Queueing and thread contention explained most of the remote setup’s median gap against co-location at equal CPU counts. It is a useful diagnostic example, not a ranking of deployment models or a benchmark of LLM serving."
seoDescription: "Netflix compares JVM, co-located and remote inference in one recommendation workload and explains why queueing mattered more than the network hop."
evidence: "Engineering reading from 11 December 2026; first-party architecture retrospective and a single recommendation-workload replay."
source:
  title: "Netflix TechBlog: Inference in Netflix’s Model Serving"
  url: "https://netflixtechblog.com/inference-in-netflixs-model-serving-from-classical-ml-to-llms-28ba6b9b08f1"
---

## A separate runtime, not a separate operator experience

Moving inference out of the JVM let Netflix use specialized inference engines and scale that work separately. The trade-off was another service to operate. Netflix describes using a common inference protocol and a shared control plane while retaining remote and co-located placement options. Co-location removes the hop but ties the two containers to the same scaling unit and failure domain.

## Before moving the service closer

Break the trace into serialization, transport, queueing and execution. Inspect CPU throttling or saturation by pod, not only the cluster average. Netflix saw some workflow pods fully occupied even though average CPU utilization was much lower. If replicating the experiment, keep offered load and CPU budgets comparable before testing a separately tuned configuration.
