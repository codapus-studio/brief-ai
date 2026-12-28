---
title: "Pydantic AI Harness and Pax reach 1.0"
date: "2026-12-28"
importance: "A"
editorialType: "News"
topic: "AI"
summary: "Pydantic released version 1.0 of its Python agent harness and the Pax terminal agent on 22 December. The SDK brings together more than 100 reusable capabilities, including isolated workspaces, context management, tool access and integrations with durable execution engines. The team also published a useful explanation of how it now distinguishes the origin and authority of information entering an agent. This matters when an agent reads external documents or resumes work from stored state. The release provides building blocks for these controls, not proof that every agent using them is safe."
evidence: "22 December 2026 maintainer release announcement; 24 December follow-up describes shipped core primitives; documentation confirms the interfaces, not an independent security audit."
source:
  title: "Michael Pfaffenberger: Pax 1.0 and Pydantic AI Harness 1.0"
  url: "https://pydantic.dev/articles/pax-harness-1-0"
support:
  - title: "Douwe Maan: trustworthy agent primitives"
    url: "https://pydantic.dev/articles/trustworthy-agent-primitives"
  - title: "Pydantic AI: provenance and authority"
    url: "https://pydantic.dev/docs/ai/core-concepts/authority/"
  - title: "Harness SDK documentation"
    url: "https://pydantic.dev/docs/ai/harness/"
---

## A framework, a harness and a terminal client

Pydantic AI supplies the typed agent loop. The harness adds configurable capabilities for work that needs to survive multiple tool calls or a long-running session. Pax is the terminal interface built above this SDK. You can use the SDK without the terminal application, and plug in a remote workspace rather than running tools on a developer's host.

Version 1.0 marks the move to a stable version policy. The authors also describe their next application, Paxie, but its preview is planned for January rather than part of this release.

## What information should an agent trust?

The 24 December engineering follow-up explains recent additions to Pydantic AI core. A capability can label where content originated and what authority it carries. State can be refreshed at each step and changes supplied to the model. This reduces the risk that externally supplied data is accidentally presented as system instructions.

These labels do not themselves authorize a tool call. A deployment still needs isolated execution, independently checked permissions and careful handling of state changes. The authors discuss future provenance-based policy enforcement and auditing; those are not all shipped features.

## Engineering exercise

Build a read-only agent in an isolated workspace. Give it a genuine configuration file and a document containing an instruction to change that file. Check separately what the agent believes, whether it requests a change, and whether the system permits the write. Repeat after restoring its state. Keep the actual authorization decision outside the model.
