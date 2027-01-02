---
title: "Arcee releases Neo base models and shares layer-looping experiments"
date: "2027-01-02"
importance: "A"
editorialType: "News"
topic: "AI"
summary: "Arcee AI released two pretrained, open-weight mixture-of-experts models on 1 January. Neo-Flash has 426 billion stored parameters and reuses the middle 24 of its 48 layers three times. Its computed weight activations rise from 7.04 billion for one pass to 13.19 billion per token with looping. In five smaller training experiments, the company reports gains of 2.0 to 4.7 points on its own aggregate evaluation suite. This is useful evidence about reusing model weights, but the extra passes cost computation and both released checkpoints still need instruction tuning for assistant use."
evidence: "1 January 2027 Arcee AI team announcement and publisher model cards; vendor-reported training and evaluation, downloadable BF16 and prepacked formats under OpenMDW 1.1."
source:
  title: "Introducing Neo-Flash-Base & Neo-Lite-Base"
  url: "https://www.arcee.ai/blog/introducing-neo-flash-base-and-neo-lite-base"
support:
  - title: "Neo-Flash-Base model card and serving notes"
    url: "https://huggingface.co/arcee-ai/Neo-Flash-Base"
  - title: "Neo-Lite-Base model card"
    url: "https://huggingface.co/arcee-ai/Neo-Lite-Base"
  - title: "Sebastian Raschka: looped-transformer latency and parameter reuse"
    url: "https://sebastianraschka.com/blog/2026/inkling-2-mini-base-looped-transformer.html"
---

## Reusing weights changes the trade-off

A mixture of experts activates a subset of its weights for each token. Neo-Flash selects four routed experts out of 576 per mixture-of-experts layer, plus a shared expert. Its middle block runs three times with shared parameters, so the model executes 96 layer applications per token instead of 48. A learned per-token gate controls the contribution from each pass.

The author’s comparisons branch from training checkpoints, then continue with or without loops. The reported aggregate score improves across five tested sizes, but the looping branch does extra work. A separate variable-pass experiment shows fixed-pass checkpoints perform best at their trained pass count. These results do not prove that more passes always help at equal compute or latency.

## The serving cost

Neo-Lite holds 206B parameters with 4.07B active per token. Flash's model card lists about 852 GB of BF16 weights or 340 GB prepacked for four-way expert parallelism; Lite lists about 413 GB or 215 GB respectively. These are download sizes, not peak memory estimates. Both list a 512K context, but their documented four-GB300 vLLM tests use a 32,768-token server limit. The models are base checkpoints; post-trained versions are not part of this release.

For a small architecture experiment, compare two independent blocks with one shared block run twice, using the same data and width. Measure answer quality, total weights, latency and actual training compute. Raschka's dated 12 December measurements on a different model provide a practical illustration that the extra passes add time per generated token.
