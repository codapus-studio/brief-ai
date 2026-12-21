---
title: "Gemini Decision 2 updates Google’s closed-set decision model"
date: "2026-12-17"
importance: B
editorialType: News
topic: AI
summary: "Gemini Decision 2 scores a fixed list of choices rather than writing a free-form reply. It can take inputs such as text, audio, images and PDFs, which could be useful for routing tickets or deciding when to ask for a human review. Google reports a 13-point gain over its predecessor on the Artificial Analysis Decision Index. That doesn't tell you how confident, fast or accurate it will be on your own cases."
seoDescription: "Google announced Gemini Decision 2, a model for scoring predefined choices rather than drafting open-ended responses."
evidence: "Google’s announcement reports supported modalities and a named benchmark comparison."
source:
  title: "Google: Gemini Decision 2"
  url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/"
---

## What the source shows

A closed set can be useful for routing tickets, checking rubric criteria or choosing whether a task needs review. The option definitions and the fallback still belong to the application. Treat an uncertain or out-of-scope input as a design case rather than assuming it will fit one of the listed choices.

## What to check

Compare the model with a rule-based router and a generative baseline on the same held-out inputs. Include examples that should go to a human instead of forcing a label.
