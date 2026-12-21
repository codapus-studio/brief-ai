---
title: "Google brings Claude to the Gemini agent and plans an OpenAI preview"
date: "2026-12-10"
importance: "A"
editorialType: "News"
topic: "AI"
summary: "Google is letting administrators use Claude Opus 5.5 or Sonnet 5.5 inside the Gemini business agent. On 9 December, Google said an OpenAI preview would follow the next week; it wasn’t available at the time of the announcement. A shared front end makes it easier to try other models, but it doesn’t tell you whether connectors, tool permissions, latency or cost behave the same way."
seoDescription: "Google expands model choice in its Gemini business agent with administrator-enabled Claude and a forthcoming OpenAI preview."
evidence: "Google product announcement and administrator documentation"
source:
  title: "Google Cloud: What's new with the Gemini agent"
  url: "https://cloud.google.com/blog/products/ai-machine-learning/whats-new-gemini-agent"
support:
  - title: "Google Cloud: Set model access in the web app"
    url: "https://docs.cloud.google.com/gemini/enterprise/docs/manage-web-app-features"
---

## What changed

Google announced the wider Gemini agent rollout on 9 December. Claude is an administrator-enabled option; OpenAI model access was described as a preview starting the following week, not a feature already available that day. This is a change to the Gemini enterprise experience, not a general-purpose API for switching providers in any application.

## What to verify before enabling another model

Use the same small set of real workflows with synthetic records: one document question, one denied data lookup, and one connector action that requires approval. Check source attribution, the denied path, action behaviour, latency and how usage is recorded. A shared front end reduces onboarding work; it does not remove the need to verify controls and behaviour per backend.
