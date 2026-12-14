---
title: "Cloudflare opens Infire and shows how a split inference request moves"
date: "2026-12-14"
importance: B
editorialType: Engineering
topic: AI
summary: "Cloudflare published Infire, a Rust inference engine, and described how its example setup splits prompt processing from token generation. A router sends a request to both servers, then the prefill server transfers the prompt’s key-value cache over RDMA so the decoder can continue. That transfer and its failure modes become part of serving the request. Cloudflare’s example uses dedicated H200 machines and separate private workers; the design is not evidence that splitting a smaller deployment will improve its latency."
seoDescription: "Cloudflare published Infire, a Rust inference engine, and described how its example setup splits prompt processing from token generation."
evidence: "First-hand implementation write-up, 11 December; hardware-specific example."
source:
  title: "Cloudflare Engineering · Open-sourcing Infire"
  url: "https://blog.cloudflare.com/open-sourcing-infire/"
---

Prefill builds the state needed to start generation. The decode server then uses that state to generate output. Splitting the work creates a network dependency where the single-server design had none. The write-up also says Infire’s disaggregated workers have no application-layer authentication, so the example keeps them on a private network.

## Engineering reading

Sketch a request trace with separate spans for queueing, prefill, cache transfer and decode. If the decoder is ready but the transfer is late, the trace should show that distinction rather than blaming the GPU. Compare under the same arrival pattern before committing to the split.
