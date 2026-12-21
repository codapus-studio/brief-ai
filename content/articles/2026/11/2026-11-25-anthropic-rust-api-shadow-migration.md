---
title: "Anthropic checks a Rust API against what production actually does"
date: "2026-11-25"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "Anthropic could get its existing tests to pass before its new Rust API behaved like the Python service in production. Running the same requests through both versions exposed differences the tests had missed. That is the part I'd copy for an API migration, whether or not an agent wrote the code. A difference isn't automatically a regression: the old API can be wrong too, so someone still needs to decide which behaviour the contract should keep."
seoDescription: "Anthropic compared responses from its new Rust API with its Python implementation using production-shaped traffic."
evidence: "Archive reading · Anthropic production migration write-up."
source:
  title: "Anthropic: Migrating our Messages API to Rust"
  url: "https://www.anthropic.com/research/migrating-api-to-rust"
---

## Engineering takeaway

Diff old and new implementations with the same sanitized inputs. Classify differences as intended change, implementation regression or irrelevant variation, and feed the regressions back into contract tests.
