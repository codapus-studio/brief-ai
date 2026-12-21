---
title: "What it took to serve Mistral Large 4 on vLLM"
date: "2026-10-29"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Getting Mistral Large 4 onto vLLM took more than loading its weights. The teams describe how they process long inputs in parallel, use a built-in draft decoder and split prompt processing from token generation. Read it as a breakdown of the choices behind a large-model rollout. The gains were measured on the authors’ setup, so test first-token latency and generation speed separately before using the numbers to size your own deployment."
seoDescription: "The vLLM team and Mistral explain why shipping support meant changing the serving stack, not just loading model weights."
evidence: "Archive reading · Implementation write-up by Mistral and the vLLM team."
source:
  title: "vLLM: Day 0 support for Mistral Large 4"
  url: "https://vllm.ai/blog/2026-10-29-mistral-large-4"
---

## Engineering takeaway

Start with the prefill and decode sections. Prefill processes the input before the first answer token; decode generates the answer one step at a time. Compare first-token latency and output speed separately before adopting a serving optimisation.
