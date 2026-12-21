---
title: "One search index for text, images and video"
date: "2026-11-30"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Clipstral lets a text query find images and video using what is in the media, not just its captions. Mistral released the weights, so you can test it on the screenshots, clips and languages you actually have. I'd compare it with a caption-only search and count how often the right item appears in the first few results. That tells you more about whether to rebuild the index than the vendor's benchmark alone."
seoDescription: "Mistral’s Clipstral embeds multilingual text, images and clips in the same space so text queries can retrieve media directly."
evidence: "Archive reading · Model release with vendor-reported benchmark results."
source:
  title: "Mistral: Introducing Mistral Multimodal Embed"
  url: "https://mistral.ai/news/mistral-multimodal-embed/"
---

## Engineering takeaway

An embedding is a list of numbers used to place similar things near one another. Compare a caption-only baseline with cross-modal retrieval on a small set that contains screenshots, short clips and multiple languages. Track how often the first few results contain the correct item.
