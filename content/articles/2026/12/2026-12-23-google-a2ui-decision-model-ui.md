---
title: "Google shows how agents can choose UI layouts without generating all of them"
date: "2026-12-23"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "Google's A2UI team shows an experimental SDK extension that lets a decision model choose a registered UI template, fill slots and select optional components. If no template fits confidently, the agent can generate a different screen using its permitted component catalogue or stay with text. The authors report equal pass rates on a small structured-screen test with twelve times fewer input tokens."
evidence: "21 December 2026 first-party engineering post; experimental Python SDK and 16 structured screens."
source:
  title: "Greg Spencer and Vishal Motwani: Using decision models with A2UI"
  url: "https://developers.googleblog.com/using-decision-models-with-a2ui/"
support:
  - title: "A2UI Decision Models Quickstart: Card Dealer and Typeahead"
    url: "https://a2ui.org/quickstart/decision-models/"
---

## Engineering reading

The earlier Gemini Decision 2 announcement explained picking from a defined set of answers. This write-up shows how that capability can control a UI. For example, code can render a recognised card from a template and the model can choose whether optional sections are useful. A request outside the template set can go through A2UI Express instead.

In the 16-screen test, both approaches achieved 93.8% on the authors' success measure. Separate timings for batches of decisions are not end-to-end page timings.

Try the quickstart with three kinds of requests: one matching a known card, one needing only text and one requiring a new arrangement. Check what components are allowed and how the application validates actions. The renderer is not an authorisation boundary.
