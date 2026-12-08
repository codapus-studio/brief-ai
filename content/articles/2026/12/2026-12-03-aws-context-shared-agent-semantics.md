---
title: "AWS Context brings shared business definitions to agents"
date: "2026-12-03"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "AWS Context gives agents an MCP interface for looking up shared business definitions, policies and data sources. AWS lists Ireland among the generally available regions and says some capabilities, including ontologies and feedback-driven learning, remain in preview. The engineering question is whether the same query produces consistent, permission-scoped answers across agents. A launch note tells you the intended behaviour, not how reliably it handles your access model."
seoDescription: "AWS Context gives agents an MCP interface for looking up shared business definitions, policies and data sources."
evidence: "AWS release note dated 1 December; preview features are separate."
source:
  title: "AWS Context general availability announcement"
  url: "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/"
---

## Engineering takeaway

Test a metric with two conflicting definitions and two roles that have different access. Verify which version each agent uses, what source it cites, and whether a role with reduced privileges receives only the data it is entitled to see.
