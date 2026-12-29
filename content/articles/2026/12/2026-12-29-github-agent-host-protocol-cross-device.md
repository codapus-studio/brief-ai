---
title: "GitHub’s Agent Host Protocol separates sessions from their clients"
date: "2026-12-29"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "In a 17 November engineering write-up, GitHub explains how it moved agent sessions out of a single editor lifecycle. Its Agent Host Protocol lets different clients interact with server-owned session state. Two host implementations exposed assumptions that one would have hidden. This is a useful older architecture reading about reconnecting to agents from different devices."
evidence: "Dated engineering reading, 17 November 2026, Connor Peet and Rob Lourens; first-hand implementation description, not a durability or exactly-once proof."
source:
  title: "GitHub Engineering: Building the Agent Host Protocol"
  url: "https://blog.github.com/engineering/engineering-principles/building-the-agent-host-protocol-for-sessions-that-continue-across-devices/"
support:
  - title: "Agent Host Protocol specification"
    url: "https://microsoft.github.io/agent-host-protocol/"
---

## Decouple the client and the agent

A browser, phone or editor should be able to disconnect while the agent continues. GitHub's architecture uses a host to own session state. Clients exchange actions over channels and receive the host's updates. The host can run locally or on a remote environment.

The VS Code host is written in TypeScript while GitHub's host is written in Rust. Reusing the protocol across separate implementations exposed previously implicit assumptions about session identifiers and tool output. Libraries are available in several languages.

## What a protocol does not guarantee

Reconnecting to a session is not the same as recovering the execution of a tool after the host crashes. In particular, replaying a client action does not by itself prove that a downstream side effect occurred only once. The state synchronization contract and the execution contract have to be considered separately.

## Engineering reading

Design a client that disconnects immediately after sending an approval, then reconnects from another device. What should the server acknowledge, and how does the client know the action already happened? Test the reconnect separately from a host restart and from an external API accepting a duplicate request.
