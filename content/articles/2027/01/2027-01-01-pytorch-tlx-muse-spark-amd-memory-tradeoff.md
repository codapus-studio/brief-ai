---
title: "Faster model decoding on AMD comes with a smaller KV-cache pool"
date: "2027-01-01"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Meta and AMD report faster Muse Spark Open decoding on eight MI350X GPUs using TLX kernels in SGLang. Median time per output token fell from 9.34 to 3.59 milliseconds at batch size one, and from 25.38 to 20.47 at batch size 64. The reference integration, however, increased loaded weight memory from 87.4 to 186.5 GB per GPU. Its key-value cache pool shrank substantially, so the faster decoder may not be the best choice for every long-context workload."
evidence: "30 December 2026 PyTorch engineering post by Meta and AMD teams; three-run medians against stock SGLang 1.0.0 on matching hardware/checkpoint, random 8K-input/1K-output prompts and separate accuracy checks."
source:
  title: "Faster Muse Spark Open decoding on AMD MI350X with TLX kernels"
  url: "https://pytorch.org/blog/faster-muse-spark-open-decoding-on-amd-mi350x-with-tlx-kernels/"
support:
  - title: "Inference benchmarking guide"
    url: "https://ai.codapus.studio/guides/benchmarking-llm-inference/"
---

## Why fusing kernels helps

A serving engine launches many GPU operations for every decoded token. Combining operations can avoid intermediate memory traffic and launch overhead. The authors apply TLX, an extension to Triton, in a mixture-of-experts decoder while retaining the rest of the server.

On the specified hardware, output throughput per GPU was 13 to 34 tokens/s at batch one and 278 to 349 at batch 64. The five paired accuracy comparisons had reported confidence intervals including zero; that does not prove numerical equivalence or rule out small regressions.

## The memory cost

The reference implementation retains an additional representation of expert weights. The cache for intermediate attention state falls from 19.2 million to 3.1 million tokens. A system with many active long contexts could lose useful concurrency even if individual decoding steps are faster. This is a risk suggested by the memory figures, not a measured regression on that workload.

## A practical comparison

Replay short and long requests separately, with the same model, quantization and quality checks. Measure time to first token, output speed, cache evictions and completed requests meeting latency targets. A lower per-token latency is only one part of the serving decision.
