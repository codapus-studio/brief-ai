---
title: "A typed extractor does not need to generate a document"
date: "2026-10-19"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Cloudflare’s Clairic preview takes a schema and returns one typed value per requested field instead of generating an arbitrary response string. That is relevant to pipeline engineers who need dates, amounts and other machine-consumable values to fit a contract. Type validity is only the first check: a well-typed amount can still refer to the wrong field, or be an inference where the pipeline required a value explicitly present in the source."
seoDescription: "Cloudflare’s Clairic preview takes a schema and returns one typed value per requested field instead of generating an arbitrary response string."
evidence: "Archive reading · Cloudflare hosted preview announcement and vendor comparison."
source:
  title: "Cloudflare: Introducing Clairic extraction models"
  url: "https://blog.cloudflare.com/clairic-extraction-model/"
---

## Engineering takeaway

Evaluate examples with several plausible totals and documents with a genuinely missing field. Keep schema validity, extraction accuracy and the decision to return null as separate checks.
