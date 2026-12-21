---
title: "Agent Plugins 1.1 adds a shared format for hooks"
date: "2026-12-20"
importance: B
editorialType: News
topic: "AI"
summary: "Agent Plugins 1.1 gives compatible clients a common format for running hooks on events such as tool calls or file edits. A plugin can describe the kind of operation it cares about instead of naming a different tool in every client. That's useful for reuse, but check whether the client and version you run actually emit the event. Keep authorization at the service or tool boundary rather than relying on an optional hook."
seoDescription: "Agent Plugins 1.1 standardizes hook registration and tool profiles, but client support and enforcement boundaries still need verification."
evidence: "16 December specification update described by Vercel, one of the project initiators."
source:
  title: "Vercel: Agent Plugins 1.1 brings portable hooks to agents"
  url: "https://vercel.com/changelog/agent-plugins-1-1-brings-portable-hooks-to-agents"
support:
  - title: "Agent Plugins: specification, schemas and client list"
    url: "https://agent-plugins.org/"
---

## What is portable

The shared package format already bundled instructions and MCP server configuration. Version 1.1 adds executable handlers for points in the agent lifecycle. A handler can react to a normalized file-modification event without hard-coding every client’s editing tool name, provided the client emits the necessary profile.

## What to check

Run the same benign edit in two supported clients and verify that the hook sees the event, path and outcome you rely on. Test failure and missing-hook behavior. Hooks can be useful for checks and feedback; enforce consequential authorization at the tool or service boundary, not just in an optional client integration.
