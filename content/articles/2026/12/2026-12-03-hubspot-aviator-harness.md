---
title: "HubSpot’s Aviator offers a blueprint for a shared agent platform"
date: "2026-12-03"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "HubSpot's teams kept their existing Java services and added a shared agent harness for things like model adapters, tool discovery and isolation. Each product team still decides what its agent is allowed to do. A transcript that isn't tied to one model provider helps if you need to switch models or resume a conversation. It doesn't tell you whether a write happened just before a crash, so the runtime needs a separate way to verify that."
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
