---
title: "A small Strands lab makes the MCP boundary visible"
date: "2026-12-04"
importance: B
editorialType: Engineering
topic: AI
summary: "AWS's Strands workshop starts with a locally registered tool, moves it behind an MCP server and then rebuilds the same app with the prebuilt harness. Keeping the app the same lets you see what the protocol adds and what the harness sets up for you. The materials are public, but the default run expects Bedrock model access. Use it to learn where the boundaries are, not as proof that the demo handles production permissions or safe retries."
seoDescription: "An AWS Strands workshop follows one app from a locally registered tool to an MCP server and a prebuilt agent harness."
evidence: "Engineering reading · Public workshop materials; not a new product release."
source:
  title: "AWS Samples: Once Upon Agentic AI workshop"
  url: "https://github.com/aws-samples/sample-once-upon-agentic-ai"
---

## A focused reading path

Compare chapters 3 and 4 for what changes at the tool interface. Then inspect chapter 7 and list which wiring the harness supplies. Keep the exercise small: write down where you would capture tool outcomes, enforce permissions and decide whether a retry is safe. The demo itself does not establish those production properties.
