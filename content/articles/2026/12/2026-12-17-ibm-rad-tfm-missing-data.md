---
title: "IBM examines what tabular models learn from missing values"
date: "2026-12-17"
importance: C
editorialType: Research
topic: AI
summary: "IBM researchers varied one property of synthetic tabular data at a time to see where a pretrained tabular model struggled. One weakness appeared when the chance that a value was missing depended on the value itself. In their controlled setting, removing that dependence removed the observed gap even at a high missingness rate. This does not mean that real missing data are harmless, or that the same adaptation will help every dataset."
seoDescription: "IBM researchers varied one property of synthetic tabular data at a time to see where a pretrained tabular model struggled."
evidence: "Author-written explanation of NeurIPS 2026 work and controlled tests on synthetic tables."
source:
  title: "IBM Research on Hugging Face: RAD-TFM"
  url: "https://huggingface.co/blog/ibm-research/rad-tfm"
---

## What the source shows

Two tables can have the same proportion of blanks but provide different evidence. Missing values can arise by chance or because the value affected whether it was recorded. Test the mechanism rather than treating missingness as a single percentage.

## What to check

Mask the same share of cells in two copies of a test table. In one, choose cells randomly; in the other, preferentially hide high values. Compare error against the same unmasked targets.
