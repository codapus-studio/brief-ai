---
title: "Learning how LLMs represent token positions"
date: "2026-12-29"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "In a 15 November tutorial, Sebastian Raschka explains how language models represent token positions, including Rotary Position Embeddings (RoPE). His visual examples and small PyTorch implementations show how RoPE brings relative distance into the attention calculation. This is a useful foundation for understanding long-context inference and caching, not a performance comparison."
evidence: "Dated foundational engineering reading, 15 November 2026, Sebastian Raschka; original visual explanations and code examples."
source:
  title: "Sebastian Raschka: Understanding Positional Embeddings in Modern LLMs"
  url: "https://magazine.sebastianraschka.com/p/understanding-positional-embeddings"
support:
  - title: "Refresher: attention with code"
    url: "https://magazine.sebastianraschka.com/p/understanding-and-coding-self-attention"
  - title: "RoFormer paper"
    url: "https://arxiv.org/abs/2104.09864"
---

## Why a model needs position information

Two words can mean something different if their order changes. A transformer needs a way to include the position of a token when it works out which other tokens are relevant. The article explains absolute learned and sinusoidal positions before moving to relative positions.

RoPE rotates pairs of query and key features by an angle that depends on a token's position. For a fixed frequency, the difference between two such angles depends on the distance between the tokens. The attention calculation uses those rotated vectors.

## Learning bridge

Start with the author's attention refresher if query and key vectors are unfamiliar. Then use the visual examples of two-dimensional rotation before looking at the PyTorch code. The key idea is that the dot product of two rotated vectors changes with their relative angle.

That does not mean long-context models can automatically handle every longer sequence well. Positional encoding choices, training lengths and inference behavior are distinct questions. In a serving system, also check whether cached states correspond to the same token positions when reusing context.
