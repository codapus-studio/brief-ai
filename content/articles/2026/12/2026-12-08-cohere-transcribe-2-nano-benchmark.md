---
title: "Cohere releases Transcribe 2 and a 450M-parameter Nano model"
date: "2026-12-08"
importance: B
editorialType: News
topic: AI
summary: "Cohere released two models for turning speech into text. On its seven-dataset English benchmark, Nano had a 5.22% word error rate, compared with 4.39% for the larger model. On one test where speakers switched languages mid-sentence, that gap grew to 14.91% versus 7.05%. Those are Cohere’s results, so try your own mix of languages, accents and clip lengths before choosing the smaller model."
seoDescription: "Cohere Transcribe 2 Nano offers a smaller speech model. Compare English and mixed-language error rates before choosing a deployment."
evidence: "Cohere’s release and model cards; reported scores are from the vendor’s evaluation setup."
source:
  title: "Cohere: Transcribe 2 release and benchmark details"
  url: "https://cohere.com/blog/transcribe-2"
support:
  - title: "CohereLabs Transcribe 2 Nano model card"
    url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0-nano"
  - title: "CohereLabs Transcribe 2 model card"
    url: "https://huggingface.co/CohereLabs/cohere-transcribe-2.0"
---

## Where a smaller model fits

Word error rate counts substitutions, insertions and deletions relative to the reference transcript length. A single average can look good even when the words you care about most, such as a product name or a number, are wrong. Cohere’s model card also notes worse automatic language detection on very short clips, which matters if a pipeline splits incoming audio into small chunks.

## What to measure before choosing

Use the same labelled clips for both models. Report accuracy and time per audio minute by slice: short utterances, accents, background noise and speakers who switch languages. Treat vendor batch throughput as evidence for that batch setup, not the latency a user will experience on a laptop or a shared online endpoint.
