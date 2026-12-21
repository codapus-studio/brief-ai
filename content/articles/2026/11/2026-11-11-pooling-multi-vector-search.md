---
title: "Train a retrieval model for the vectors you can afford to store"
date: "2026-11-11"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "A search system that stores several vectors per document can match small details, but those vectors take up space. This write-up explores training the encoder so grouping token vectors together keeps more of the useful distinctions. Compare the full and smaller indexes on the same documents, especially for rare terms and exact names. A good result on one collection doesn’t tell you what your index will lose."
seoDescription: "A late-interaction retriever can keep many token vectors per document, which lets a query match local details but increases the size of the index."
evidence: "Archive reading · Technical explainer and experiment."
source:
  title: "Hugging Face: Token Pooling-Aware Training for Multi-Vector Embedding Models"
  url: "https://huggingface.co/blog/token-pooling"
---

## Engineering takeaway

Build full and pooled indexes from the same corpus. Evaluate relevance across long questions, entity names and short exact-match queries alongside disk use and p95 search latency.
