---
title: "A typed extractor does not need to generate a document"
date: "2026-10-19"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "Cloudflare’s Clairic preview returns a typed value for each field in a schema instead of writing a free-form reply. That’s convenient when a pipeline expects a date or an amount, but a number in the right format can still be the wrong total. Try a document with multiple plausible totals and another where the field is missing. Give separate scores for format, accuracy and correctly returning no value."
seoDescription: "Cloudflare’s Clairic preview takes a schema and returns one typed value per requested field instead of generating an arbitrary response string."
evidence: "Archive reading · Cloudflare hosted preview announcement and vendor comparison."
source:
  title: "Cloudflare: Introducing Clairic extraction models"
  url: "https://blog.cloudflare.com/clairic-extraction-model/"
---

## Engineering takeaway

Evaluate examples with several plausible totals and documents with a genuinely missing field. Keep schema validity, extraction accuracy and the decision to return null as separate checks.
