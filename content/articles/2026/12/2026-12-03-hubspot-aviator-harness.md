---
title: "HubSpot’s Aviator offers a blueprint for a shared agent platform"
date: "2026-12-03"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "HubSpot embedded a common agent harness in the Java services its teams already owned. The platform handles common concerns like model adapters, tool discovery, and isolation; product teams retain ownership of what their agents do. A provider-neutral transcript helps the runtime switch models or resume later. For platform engineers, the useful boundary is between conversation recovery and execution recovery: restoring the transcript does not prove a side effect can be repeated safely."
seoDescription: "HubSpot embedded a common agent harness in the Java services its teams already owned."
evidence: "Engineering reading · Originally published 19 November"
source:
  title: "Ze’ev Klapow, HubSpot Engineering"
  url: "https://hubspot.engineering/blog/aviator-hubspots-agent-harness/"
support:
  - title: "Agent Skills specification"
    url: "https://agentskills.io/"
---

## One design exercise

Imagine a tool returned success to its backend but the runtime crashed before saving the result. Draw the boundary between the transcript and the operation’s durable identity. Decide how the resumed agent can tell whether to return the recorded result, look up the operation, or ask for help.
