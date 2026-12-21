---
title: "Cloudflare opens Infire and shows how a split inference request moves"
date: "2026-12-14"
importance: B
editorialType: Engineering
topic: AI
summary: "Cloudflare released Infire, a Rust inference engine that can run prompt processing and token generation on different servers. In its example, the router sends the request to both and the prompt server transfers the key-value cache over RDMA so generation can continue. That gives you a new network dependency to measure and handle when it fails. Cloudflare shows this on dedicated H200 machines with private workers, not that the split makes smaller setups faster."
seoDescription: "Cloudflare published Infire, a Rust inference engine, and described how its example setup splits prompt processing from token generation."
evidence: "First-hand implementation write-up, 11 December; hardware-specific example."
source:
  title: "Cloudflare Engineering · Open-sourcing Infire"
  url: "https://blog.cloudflare.com/open-sourcing-infire/"
---

Prefill builds the state needed to start generation. The decode server then uses that state to generate output. Splitting the work creates a network dependency where the single-server design had none. The write-up also says Infire’s disaggregated workers have no application-layer authentication, so the example keeps them on a private network.

## Engineering reading

Sketch a request trace with separate spans for queueing, prefill, cache transfer and decode. If the decoder is ready but the transfer is late, the trace should show that distinction rather than blaming the GPU. Compare under the same arrival pattern before committing to the split.
