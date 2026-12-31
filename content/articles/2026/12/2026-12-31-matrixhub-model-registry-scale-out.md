---
title: "Cache model weights inside the cluster before adding inference replicas"
date: "2026-12-31"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Yiting Jiang, a MatrixHub maintainer at DaoCloud, demonstrates using a local Hugging Face-compatible registry to serve model weights to vLLM. The first pull fills the registry cache and later replicas use the internal copy. In the walkthrough, a 1.5 GB model downloads from the cache in 16.7 seconds at around 91 MB/s. The slower public-internet comparison is illustrative rather than measured. The useful idea is to move repeated large downloads off the internet and into infrastructure that the platform team controls."
evidence: "30 December 2026 CNCF engineering article by a project maintainer; one measured cached download of a small model, illustrative external-link comparison, not a production scale-out benchmark."
source:
  title: "Pull once, serve every replica: faster vLLM model loading with MatrixHub"
  url: "https://www.cncf.io/blog/2026/12/30/pull-once-serve-every-replica-faster-vllm-model-loading-with-matrixhub/"
support:
  - title: "MatrixHub proxy-project setup"
    url: "https://matrixhub.ai/docs/guides/mirror-from-huggingface/"
  - title: "vLLM model loading documentation"
    url: "https://docs.vllm.ai/en/latest/models/supported_models/#matrixhub"
---

## Engineering reading: a model is a deployment dependency

Adding more inference pods means adding more copies of the model weights to GPU memory. If each new node has to retrieve the artifacts from an external registry, the rollout can compete for internet bandwidth.

MatrixHub acts as a local proxy that implements the Hugging Face Hub interface. In the example the serving process points its existing client at the internal registry through HF_ENDPOINT. A cached model keeps its original repository name. Private projects need their own credentials.

## Interpreting the demonstration

The author uses Qwen3-0.6B, measuring 91 MB/s and 16.7 seconds for 1.5 GB of model weights. The comparison with a 9 MB/s public download is an assumed rate limit, not a measured baseline. There is no measured ten-replica performance result here.

In a larger cluster the internal cache can itself become a bottleneck. Storage throughput, replica placement, concurrent requests, registry availability and authentication all matter.

## Try it on a non-production cluster

Measure cold upstream fetch, warm registry fetch and local-node reuse separately. Add several replicas at once and record download bytes, network contention and time until a pod can return its first valid inference response. Pin the model revision and ensure the registry verifies the expected artifacts. Avoid changing these controls just to make a rollout faster.
