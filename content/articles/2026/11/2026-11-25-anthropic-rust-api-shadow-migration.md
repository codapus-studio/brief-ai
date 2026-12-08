---
title: "Anthropic checks a Rust API against what production actually does"
date: "2026-11-25"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "Anthropic compared responses from its new Rust API with its Python implementation using production-shaped traffic. Its existing tests passed at a high rate well before the shadow comparison showed acceptable parity, exposing behaviours that the test suite had not captured. The important part is the independent oracle, not simply the rewrite or the use of coding agents. Existing production behaviour can itself contain a bug, so discrepancies still require a human decision about expected behaviour."
seoDescription: "Anthropic compared responses from its new Rust API with its Python implementation using production-shaped traffic."
evidence: "Archive reading · Anthropic production migration write-up."
source:
  title: "Anthropic: Migrating our Messages API to Rust"
  url: "https://www.anthropic.com/research/migrating-api-to-rust"
---

## Engineering takeaway

Diff old and new implementations with the same sanitized inputs. Classify differences as intended change, implementation regression or irrelevant variation, and feed the regressions back into contract tests.
