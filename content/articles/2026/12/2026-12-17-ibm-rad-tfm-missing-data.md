---
title: "IBM examines what tabular models learn from missing values"
date: "2026-12-17"
importance: C
editorialType: Research
topic: AI
summary: "IBM researchers found that knowing how many cells are blank doesn't tell you why a tabular model struggles. In their synthetic tests, performance suffered when the chance that a value was missing depended on the value itself. Removing that dependence removed the observed gap even with a lot of blanks. The useful test on your own data is to vary which rows go missing, not just how many."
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
