---
title: "One search index for text, images and video"
date: "2026-11-30"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Mistral’s Clipstral maps multilingual text, images and clips into a shared numerical space so a text query can retrieve media without searching captions alone. The released weights make it possible to benchmark in your own environment. The practical decision is whether one common index improves recall enough to justify re-embedding and storage costs. Mistral’s reported comparisons do not substitute for testing your own media and languages."
seoDescription: "Mistral’s Clipstral embeds multilingual text, images and clips in the same space so text queries can retrieve media directly."
evidence: "Archive reading · Model release with vendor-reported benchmark results."
source:
  title: "Mistral: Introducing Mistral Multimodal Embed"
  url: "https://mistral.ai/news/mistral-multimodal-embed/"
---

## Engineering takeaway

An embedding is a list of numbers used to place similar things near one another. Compare a caption-only baseline with cross-modal retrieval on a small set that contains screenshots, short clips and multiple languages. Track how often the first few results contain the correct item.
