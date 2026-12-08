---
title: "Post-training an agent means learning from a sequence"
date: "2026-10-20"
published: "2026-12-03"
importance: B
editorialType: Engineering
topic: AI
summary: "Hugging Face’s curriculum explains how agent post-training differs from tuning models on isolated answers. A useful trace includes the call, the tool result and the decision that follows it, so the training examples and scores must describe a sequence. The lessons contrast imitation, distillation and reinforcement learning. They are a learning path with examples rather than a prescription for which method works on a given production system."
seoDescription: "Hugging Face’s curriculum explains how agent post-training differs from tuning models on isolated answers."
evidence: "Archive reading · Hands-on curriculum from Hugging Face."
source:
  title: "Hugging Face: A curriculum for post-training agents"
  url: "https://huggingface.co/blog/huggingface/train-agents"
---

## Engineering takeaway

Start with ten human-reviewed traces. Label which tool results justify the next action before choosing a training method; the labels expose what a one-turn answer score would miss.
