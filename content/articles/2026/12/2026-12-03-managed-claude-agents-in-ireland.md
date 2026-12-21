---
title: "AWS previews managed Claude agents in Ireland"
date: "2026-12-03"
importance: A
editorialType: News
topic: AI
summary: "AWS's Ireland preview manages the conversation and tool-calling loop for long-running Claude agents. IAM controls access to the agent and its sessions, but your team still decides whether tools run in AgentCore Runtime or on your own runner. MCP integrations go through AgentCore Gateways in this preview. Before adopting it I'd run a read-only call and a denied test call, then check which identity reached each tool and what the audit logs recorded."
seoDescription: "AWS is previewing a managed Claude agent loop in its Ireland region."
evidence: "Vendor release · Public preview · Announced 1 December"
source:
  title: "AWS announcement"
  url: https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/
support:
  - title: "AWS documentation: preview boundaries, tool runner and MCP"
    url: https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock-limitations.html
---

AWS announced a managed loop for long-running Claude agents on 1 December. The preview includes its Ireland region and exposes controls for agent and session access through IAM. AWS also describes auditing and tracing via CloudTrail and CloudWatch.

## What stays on the platform team's plate

AWS can manage the agent loop without owning every execution decision. The tool runner can live in AgentCore Runtime or be run by the customer. In this preview, MCP integration goes through AgentCore Gateways. Those choices matter if tools need different network access, identity scope, or approval rules.

## What I'd verify before adopting it

Start with one read-only tool and one approval-gated test operation. Verify which identity appears at the destination, whether a denied call is visible in the audit trail, and whether an operator can trace the decision end to end. These are suggested acceptance checks, not measured results.
