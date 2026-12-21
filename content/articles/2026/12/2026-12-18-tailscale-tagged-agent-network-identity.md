---
title: "Tailscale tests what identity a hosted agent carries onto a private network"
date: "2026-12-18"
importance: C
editorialType: Engineering
topic: "AI"
summary: "A Tailscale engineer checked what a receiving service saw when a hosted agent connected to a test network. Even though the agent asked before reaching each destination, the network saw it as the human user. The write-up explains how dedicated device tags and restricted grants can give an agent its own network identity. Start by checking the caller your service actually sees, then check what that caller is allowed to do inside the app."
seoDescription: "A Tailscale engineering read separates consent for a destination from the identity and permissions of the caller."
evidence: "First-hand test published 14 December, included as an evergreen engineering read; one hosted-agent integration on a test network."
source:
  title: "Tailscale: How to secure AI agent access to your Tailscale network"
  url: "https://tailscale.com/blog/ai-agents-tailscale-identity-tags-policy"
---

## What the receiving service sees

An isolated runtime can still join the network as an overprivileged principal. The author observed that connections were attributed to the human’s login rather than a separate tagged identity. Destination prompts do not change who the network thinks connected.

## What to try

In a test environment, define one allowed destination and one denied destination for a dedicated workload identity. Check the observed caller on the receiving side, then verify both decisions. Network reachability and application-level permission are separate controls.
