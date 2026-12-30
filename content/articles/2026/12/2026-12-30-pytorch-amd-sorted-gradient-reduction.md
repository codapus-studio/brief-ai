---
title: "A faster PyTorch gradient kernel reduces contention on repeated indices"
date: "2026-12-30"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Meta and AMD engineers redesigned the backward path of PyTorch index selection for a pattern common in recommendation models. Grouping and reducing gradients for repeated indices reduced contention when many GPU threads updated the same row. The authors report up to 119 times faster execution on an eligible kernel case and geometric-mean gains of 5.6–6.7 times across eligible calls. A few production models saw training steps shorten by 5–8%, a much more useful measure of model-level impact."
evidence: "29 December 2026 PyTorch engineering write-up; AMD MI300X/MI350X kernel sweeps and contributor-reported production-model validation, not a general training benchmark."
source:
  title: "Meta and AMD contributors: Redesigning PyTorch index_select Backward on AMD GPUs"
  url: "https://pytorch.org/blog/from-atomic-contention-to-100x-speedups-redesigning-pytorchs-index_select-backward-on-amd-gpus/"
support:
  - title: "PyTorch tutorial: automatic differentiation"
    url: "https://docs.pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html"
  - title: "Implementation review and benchmark details"
    url: "https://github.com/pytorch/pytorch/pull/200477"
---

## Why repeated indices matter

Imagine selecting the same row of an embedding table thousands of times. During backpropagation, each occurrence contributes a gradient to that row. Many concurrent atomic updates targeting the same memory location create contention.

The contributors sort the indices, group the matching rows and reduce their gradient contributions in chunks. They put the optimization underneath the existing index-add operation instead of registering a new backward implementation, preserving support for higher-order differentiation and compilation.

## Smaller inputs need a different path

Sorting is not free. The article restricts the optimized path to supported types, row widths and large input counts, including widths of 128 or 256 and at least one million indices. The existing kernels remain in use when the shape is not eligible. The peak kernel gain on MI300X was 119 times; the corresponding reported gain on MI350X was up to 100 times. Neither means the whole trainer becomes a hundred times faster.

## What to measure

Start with the PyTorch autograd tutorial to understand how gradients from repeated selections accumulate. Then compare a repeated-index batch with a mostly unique-index batch. Measure complete training steps, temporary memory and numerical correctness, not just the hottest kernel. The source describes the implementation and internal tests; check your actual PyTorch build before assuming that it includes the optimization.
