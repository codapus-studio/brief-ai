---
title: "Grok 5 beta documents restricted API access and a long-context price tier"
date: "2027-01-02"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "SpaceX Super Intelligence opened Grok 5 as a beta for selected enterprise API customers. The documentation lists a 576,000-token combined input and output context, with reasoning and tool calls counted toward the default output limit. The price of all tokens in a request doubles once the prompt reaches 256,000 tokens, even during the temporary beta discount. Engineers evaluating a model for long-running agents should account for that threshold and programmatic context retention, not just the headline per-token price."
evidence: "31 December 2026 developer announcement and official beta API documentation, published pricing and access conditions; no independent benchmark or general availability."
source:
  title: "Grok 5 Beta developer documentation"
  url: "https://docs.grok.com/developers/grok-5-beta"
support:
  - title: "Provider launch announcement"
    url: "https://spacexsi.com/news/grok-5"
---

## A cost boundary to model

The documented promotional input/output rates are $1/$3 per million tokens below the long-context threshold and $2/$6 above it. For illustration, 255,000 uncached input tokens cost $0.255 at the beta rate, while 257,000 cost $0.514, before output or separate tool charges. That is a price example, not a measured agent workload.

The Responses API returns encrypted reasoning items that the provider instructs customers to preserve across turns. Batch sampling in one request is not supported. The advertised internal engineering scores are the provider's results; they do not establish that it is the best model on another workload.

## Practical takeaway

Treat the cost tier and the beta eligibility as deployment constraints. Replay a representative request trace, including context accumulation and output reasoning, against a pricing calculation before setting budget alerts. Keep pricing configuration separate from the model adapter so it can be revised when the beta ends.
