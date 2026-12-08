---
title: "OpenAI, Microsoft, NVIDIA and Notion back portable AI agent context"
date: "2026-12-08"
importance: A
editorialType: News
topic: AI
summary: "OpenAI, Microsoft, NVIDIA and Notion backed a working group to make it easier to carry instructions, skills and knowledge between AI agents. Its 7 December letter builds on existing conventions such as MCP, AGENTS.md and Agent Skills, rather than introducing a replacement for them. An engineering team could use the same operating playbook with several agents instead of rebuilding it for each one. The letter does not ship a new specification or show how access revocation, private memory or audit history would move between products."
seoDescription: "OpenAI, Microsoft, NVIDIA and Notion back portable agent context, but their letter does not ship a new protocol or define access revocation."
evidence: "Joint working-group letter, 7 December 2026; no released interoperability test or migration specification."
source:
  title: "Interoperable Context working-group letter"
  url: "https://interoperable-context.org/"
support:
  - title: "Model Context Protocol specification"
    url: "https://modelcontextprotocol.io/specification/2025-11-25"
---

## What the group is proposing

The four collaborators want users and teams to be able to reuse the context they build up across agent tools. A shared knowledge base and a set of versioned instructions are useful examples: they let a team change its agent without recreating the team's operating knowledge. The letter commits the group to using and extending existing conventions before creating new ones where needed.

## What should and should not travel

A Markdown runbook can be portable without giving its new reader the permissions of the old one. Treat the receiving runtime as responsible for rechecking who can read each document and which actions are allowed. A practical adoption test: have two runtimes load the same read-only skill, then revoke access to one source document. Both should stop retrieving it without needing to edit the skill. That is a useful test to define now, not a feature the letter demonstrates.
