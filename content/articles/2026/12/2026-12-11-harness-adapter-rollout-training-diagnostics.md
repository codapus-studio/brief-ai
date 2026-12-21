---
title: "Hugging Face shows what to inspect when agent training stalls"
date: "2026-12-11"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "Hugging Face’s guide shows what to inspect when a small adapter isn’t learning to work with a coding-agent harness. In one example, raising the token budget reduced cut-short runs from 27.5% to 13.2%; in another, the team filtered tasks where every attempt got the same reward. Before changing the trainer, find out why runs stopped and whether the score separates good attempts from bad ones. The numbers are from specific model and harness setups."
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
