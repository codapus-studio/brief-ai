---
title: "Claude Managed Agents adds permission policies for custom tools"
date: "2026-12-10"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "Anthropic added per-tool permission policies to custom tools in Claude Managed Agents. A service can now ask Anthropic to evaluate each call or require explicit approval every time. The distinction that matters for platform teams is that the application still runs the custom tool and must enforce the result it receives. Unconfigured custom tools default to allowing calls, so inspect deployed definitions rather than assuming the new controls apply automatically."
seoDescription: "Claude Managed Agents adds per-tool approval policies for custom tools while leaving execution and enforcement with the client."
evidence: "Anthropic release notes and tool permission reference"
source:
  title: "Anthropic: Claude Platform release notes, 9 December"
  url: "https://platform.claude.com/docs/en/release-notes/overview?entry=december-1-2026"
support:
  - title: "Anthropic: Permission policies and tool events"
    url: "https://platform.claude.com/docs/en/managed-agents/permission-policies"
---

## Where the boundary sits

With `always_ask`, a call needs confirmation. With `auto`, the policy can allow, deny or ask. Custom tools execute in the application, not in the agent service. Its own authorization, input checks and audit trail still matter independently of the service's permission result.

## A rollout check

Start with a dummy tool that writes only to a test ledger. Confirm that a denied or still-pending event writes nothing and that repeating the same approved operation does not create two entries. Also inspect the actual deployed definition for tools without explicit policies. The new feature is not a security guarantee for the application around it.
