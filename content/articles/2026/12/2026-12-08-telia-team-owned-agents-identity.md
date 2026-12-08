---
title: "How Telia keeps identity and write approval with each domain agent"
date: "2026-12-08"
importance: B
editorialType: Engineering
topic: AI
summary: "Telia describes a production system where teams own their agents and expose them through separate gateways. An orchestrator connects the agents, but the user’s identity is verified at each hop and a live catalogue write waits for human approval enforced in code. The design is useful for platform teams that want to share agent infrastructure without pooling permissions. It is a co-authored AWS customer case study, not a general benchmark for the approach."
seoDescription: "Telia’s AgentCore case study shows how per-team gateways, Entra ID and human approval protect writes in a federated agent system."
evidence: "First-hand Telia and AWS engineering case study, 7 December 2026; not an independent outcome evaluation."
source:
  title: "Telia and AWS: How Telia scales team-owned AI agents"
  url: "https://aws.amazon.com/blogs/machine-learning/how-telia-scales-team-owned-ai-agents-on-amazon-bedrock-agentcore/"
support:
  - title: "Microsoft Entra on-behalf-of flow"
    url: "https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-on-behalf-of-flow"
---

## An orchestrator is not an administrator

Telia separates the routing decision from each team’s authorization decision. Its example uses an Entra sign-in and Cedar policies to decide which tools a user can invoke. The orchestrator was introduced after there was a second agent to route to, rather than as a prerequisite for the first production use case.

## Engineering reading: test the second hop

Use two toy agents and two users. Give both users access to the first agent, but allow only one to read the second agent’s data. A successful call to the orchestrator should not make both users equivalent downstream. Add a separate test where a user is authorized to propose a change but the write does not happen until approval. Tool visibility, authorization and approval are three different decisions.
