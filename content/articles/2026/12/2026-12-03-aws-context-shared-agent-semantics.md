---
title: "AWS Context brings shared business definitions to agents"
date: "2026-12-03"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "AWS Context gives different agents one place to look up business definitions, policies and data sources through MCP. AWS lists Ireland as generally available, but features such as ontologies and feedback-driven learning were still in preview at the announcement. I'd ask the same question from two roles and check which definition and source each can see. The launch note doesn't tell you whether it will handle the permission boundaries in your own setup."
seoDescription: "AWS Context gives agents an MCP interface for looking up shared business definitions, policies and data sources."
evidence: "AWS release note dated 1 December; preview features are separate."
source:
  title: "AWS Context general availability announcement"
  url: "https://aws.amazon.com/about-aws/whats-new/2026/12/aws-context-is-now-generally-available/"
---

## Engineering takeaway

Test a metric with two conflicting definitions and two roles that have different access. Verify which version each agent uses, what source it cites, and whether a role with reduced privileges receives only the data it is entitled to see.
