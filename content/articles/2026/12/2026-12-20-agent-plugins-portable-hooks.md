---
title: "Agent Plugins 1.1 adds a shared format for hooks"
date: "2026-12-20"
importance: B
editorialType: News
topic: "AI"
summary: "Agent Plugins 1.1 adds a way for plugins to register handlers for events such as tool calls. Portable tool profiles give compatible clients a common description of operations such as file edits, even when their native tools are named differently. That can reduce integration work across coding agents, but support still depends on the client and version. A portable hook is not proof that all paths to an external action are governed."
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
