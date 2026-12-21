---
title: "Post-training an agent means learning from a sequence"
date: "2026-10-20"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "In the Hugging Face curriculum, an agent’s training example is a sequence, not just a question and answer. You need to see the tool call, what came back and what the agent decided to do with it. The lessons compare imitation, distillation and reinforcement learning with examples. Before choosing one, label a few traces by hand and see whether the next action is justified by the tool result."
seoDescription: "Hugging Face’s curriculum explains how agent post-training differs from tuning models on isolated answers."
evidence: "Archive reading · Hands-on curriculum from Hugging Face."
source:
  title: "Hugging Face: A curriculum for post-training agents"
  url: "https://huggingface.co/blog/huggingface/train-agents"
---

## Engineering takeaway

Start with ten human-reviewed traces. Label which tool results justify the next action before choosing a training method; the labels expose what a one-turn answer score would miss.
