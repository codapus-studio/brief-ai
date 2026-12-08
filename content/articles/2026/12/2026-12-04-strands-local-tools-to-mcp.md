---
title: "A small Strands lab makes the MCP boundary visible"
date: "2026-12-04"
importance: B
editorialType: Engineering
topic: AI
summary: "AWS’s Strands workshop takes a small application from a locally registered tool to an MCP server, then rebuilds the same application with the prebuilt harness. Keeping the task constant makes it easier to tell which complexity comes from the protocol and which work the harness takes over. The code is public and can be studied first; the default run expects Bedrock model access. The example is a learning lab, not a production reference architecture."
seoDescription: "An AWS Strands workshop follows one app from a locally registered tool to an MCP server and a prebuilt agent harness."
evidence: "Engineering reading · Public workshop materials; not a new product release."
source:
  title: "AWS Samples: Once Upon Agentic AI workshop"
  url: "https://github.com/aws-samples/sample-once-upon-agentic-ai"
---

## A focused reading path

Compare chapters 3 and 4 for what changes at the tool interface. Then inspect chapter 7 and list which wiring the harness supplies. Keep the exercise small: write down where you would capture tool outcomes, enforce permissions and decide whether a retry is safe. The demo itself does not establish those production properties.
