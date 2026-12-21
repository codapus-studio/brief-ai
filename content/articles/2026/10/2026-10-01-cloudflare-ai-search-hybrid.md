---
title: "Cloudflare makes hybrid retrieval the default for new search indexes"
date: "2026-10-01"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Cloudflare made AI Search generally available and turned on hybrid retrieval by default for new instances. Text matching can find an exact incident code, while semantic search can find a passage that describes the same problem in different words. Test both against questions from your own documents before assuming the combination is better. A good test checks which passages come back and whether the answer cites the right one."
seoDescription: "Cloudflare made AI Search generally available with hybrid search as the default for new instances."
evidence: "Archive reading · Cloudflare launch announcement."
source:
  title: "Cloudflare: AI Search is now generally available"
  url: "https://blog.cloudflare.com/ai-search-ga/"
---

## Engineering takeaway

Replay questions containing incident codes, product names and paraphrases. Compare lexical-only, vector-only and hybrid retrieval against the same labelled references before tuning the final-answer prompt.
