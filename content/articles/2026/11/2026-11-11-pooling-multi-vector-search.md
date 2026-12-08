---
title: "Train a retrieval model for the vectors you can afford to store"
date: "2026-11-11"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "A late-interaction retriever can keep many token vectors per document, which lets a query match local details but increases the size of the index. This write-up explores training the encoder with token pooling in mind so the compressed vectors preserve useful distinctions. The engineering question is whether recall survives at your storage budget, especially on rare terms and exact identifiers. Results on one corpus will not settle that for your own documents."
seoDescription: "A late-interaction retriever can keep many token vectors per document, which lets a query match local details but increases the size of the index."
evidence: "Archive reading · Technical explainer and experiment."
source:
  title: "Hugging Face: Token Pooling-Aware Training for Multi-Vector Embedding Models"
  url: "https://huggingface.co/blog/token-pooling"
---

## Engineering takeaway

Build full and pooled indexes from the same corpus. Evaluate relevance across long questions, entity names and short exact-match queries alongside disk use and p95 search latency.
