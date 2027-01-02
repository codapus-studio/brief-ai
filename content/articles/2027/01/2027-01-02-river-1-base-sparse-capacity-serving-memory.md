---
title: "River-1-Base separates active compute from stored model capacity"
date: "2027-01-02"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "River AI released a 2.66-trillion-parameter base model trained on 15.42 trillion tokens. Its architecture uses around 52.8 billion active non-embedding matrix-multiplication parameters per token and a mixture of local and global attention. That sparsity does not make the full model small: the model card lists a 5.32 TB BF16 checkpoint and describes offloading large conditional-memory tables to host RAM. The reported training efficiency and quality comparisons come from the developer, including some estimated competitor training budgets."
evidence: "31 December 2026 River AI announcement and released model card; vendor-reported training metrics, checkpoint layout and serving guidance; no independent runtime benchmark."
source:
  title: "Introducing River-1-Base"
  url: "https://river.ai/river-1-base"
support:
  - title: "River-1-Base model card and numerical contract"
    url: "https://huggingface.co/riverai-org/River-1-Base"
---

## The numbers describe different resources

The 62-layer model uses 1,536 routed experts in each mixture-of-experts layer, of which 16 are selected for a token, alongside two shared experts. The authors report sustained 57.3% BF16-equivalent model FLOP utilization (MFU) on 2,304 GB300 GPUs. Their reported comparisons use a private held-out corpus and, where competitors do not disclose token counts, estimated training budgets.

The model card describes a serving layout with about 1.88 TB of packed GPU weights across 16 expert-parallel ranks, plus about 469 GB of conditional-memory tables intended for CPU RAM. These figures are storage estimates, not a measured total runtime footprint; activation buffers and per-request state also need memory. The release is a completion model, not an instruction-tuned assistant.

## What to check

Before deploying a sparse model, estimate stored weights, active compute, interconnect traffic and the KV cache independently. A low active parameter count does not mean that only those weights need to be resident. Inspect the specific numerical contract and licensing conditions before changing formats or distributing derivatives. River's custom model licence includes a naming requirement for distributed downstream models.
