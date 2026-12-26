---
title: "Cloudflare separates four stages of multimodal inference"
date: "2026-12-26"
importance: "A"
editorialType: "Engineering"
topic: "AI"
summary: "Cloudflare engineers split tokenization and image encoding into separate services alongside the existing prefill and decode stages of LLM serving. This lets CPU tokenization and GPU vision processing scale independently, and makes it easier to skip encoding images whose prompt state is already cached. After moving traffic for one DeepSeek model to this architecture, they reported a fall in p95 time to first token from 10.31 to 4.96 seconds, alongside 24.2% more prompt tokens processed per second. The production traffic mix and fleet size changed between the measurement windows, so the numbers are not a controlled comparison of equal fleets."
evidence: "23 December 2026 first-party Workers AI engineering write-up; separate controlled benchmarks and production before/after observations on DeepSeek-V4.1-Flash-1214."
source:
  title: "Kaushik Chatterjee and Kevin Flansburg: Beyond prefill-decode: scaling open-weight multimodal LLMs with TEPD disaggregation"
  url: "https://blog.cloudflare.com/tepd-disaggregation/"
support:
  - title: "AI Brief: benchmarking LLM inference"
    url: "https://ai.codapus.studio/guides/benchmarking-llm-inference/"
---

## Four stages, different resource profiles

Tokenization turns the request into token IDs; vision encoding prepares representations of images. Prefill processes the input and builds the attention cache, while decode generates the answer. Keeping all four together can make CPU work, vision memory and language-model inference compete for resources. Cloudflare added separately scalable tokenizer and encoder pools to its split prefill/decode architecture.

## Read the measurements carefully

In a warm-cache document-question benchmark at concurrency 32, the new deployment reported 4.2 times the request throughput and 3.1 times the throughput per active GPU. Both configurations had the same high prompt-token reuse rate, but the separated encoder pool avoided much redundant image work. The experiment used short eight-token outputs. In another experiment, moving tokenization out of the model server increased median time to first token for million-token prompts from 1.01 to 1.43 seconds, showing the cost of an extra service boundary.

## Engineering reading

Instrument each stage separately before choosing a scaling policy. Compare cache hit and miss traffic, the transfer overhead, and the number of GPU resources consumed by each pool. A router may think a cached prefix is still available when it has just been evicted; Cloudflare describes detecting the missing embedding and retrying. Include this case when testing recovery and be careful not to turn the retry path into a second overload problem. The published results do not establish the same savings for long answer generation or a different model.
