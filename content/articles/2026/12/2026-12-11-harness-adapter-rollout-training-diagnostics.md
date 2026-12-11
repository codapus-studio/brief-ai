---
title: "Hugging Face shows what to inspect when agent training stalls"
date: "2026-12-11"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "Hugging Face engineers share a practical guide to training small model adapters for particular coding-agent harnesses. One example cut truncated rollouts from 27.5% to 13.2% by increasing the token budget; another filtered tasks that gave all attempts the same reward. The transferable lesson is to check why the run ended and whether its reward signal distinguishes good from bad attempts before judging a training recipe. The reported numbers apply to specific model and harness configurations."
seoDescription: "Hugging Face explains why truncated runs and equal-reward groups can make coding-agent adapter training stall."
evidence: "First-hand training write-up with example runs"
source:
  title: "Hugging Face: Harness Adapters for All, Now!"
  url: "https://huggingface.co/blog/harness-adapters-for-all"
---

## Engineering reading: diagnose the data before tuning the trainer

This 7 December guide follows the full harness run. In group-relative training with binary rewards, if all attempts for a task get the same result, their relative rewards cannot distinguish useful behaviour. An all-fail group may be genuinely difficult, but it can also mean the runner stopped every attempt at the same token cap or the test environment failed.

## A small audit

For a batch of attempts, count task completions, budget stops and environment failures separately. Compare the reasons for all-pass and all-fail groups before discarding questions or raising a limit. Then evaluate on held-out tasks; removing uninformative training groups alone does not show downstream improvement.
