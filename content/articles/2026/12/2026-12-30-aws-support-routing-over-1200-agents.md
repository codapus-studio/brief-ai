---
title: "AWS Support study narrows 1,289 agent choices before asking a model"
date: "2026-12-30"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "AWS researchers tested a three-stage routing pipeline against a large production-derived support dataset. The system retrieves 100 candidates from 1,289 agents, reranks them to 50 and uses Haiku 4.5 to select relevant ones. Recall rose from 56.1% with Haiku looking at the full catalog to 85.2% with the shortlist, at an estimated $8.41 per 1,000 routing requests. Precision remained only 19.6%, and the experiment measures selection rather than the success of the agents that run afterwards."
evidence: "28 December 2026 arXiv preprint by Yue Zhang, Nhan Nguyen and Radhika Bhargava; five runs on 407 internal production-derived, expert-labelled queries; cost model includes retrieval, reranking and model calls, not downstream execution."
source:
  title: "AWS Support research: How Many Agents Can an LLM Route Over?"
  url: "https://arxiv.org/abs/2612.45484"
support:
  - title: "Full paper and cost-model appendix"
    url: "https://arxiv.org/html/2612.45484v1"
  - title: "Practical guide: testing agent evidence selection"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## Why putting every tool in the prompt does not scale

The authors describe AWS Support's catalog of specialized troubleshooting agents. Instead of making the model read the entire list on every request, their router first uses embedding similarity, then a cross-encoder that scores each candidate against the query. A smaller language model makes the final selection.

## What the benchmark measured

The internal benchmark contains 407 queries from support traffic, with an average of 2.2 labelled relevant agents per query. Three domain experts contributed to the labels. Across five runs, the three-stage approach reached 85.2% recall and 76.2% completeness. Full-catalog Opus 4.8 reached 86.8% recall and 78.0% completeness, at an estimated $100.89 per 1,000 requests versus $8.41 for the smaller pipeline. The comparison already uses prompt caching for the full-catalog baseline.

There is a trade-off: the smaller pipeline averaged 6.7 seconds versus 5.7 seconds for full-catalog Opus 4.8, and its precision was just 19.6%. Cost is based on the paper's Bedrock pricing assumptions, not invoices or the cost of later agent calls.

## Engineering exercise

Treat routing as a retrieval problem with a labelled candidate set. Log which required agents survive each shortlist, how many irrelevant agents are chosen, and the total execution cost after routing. Apply identity and access policy independently of relevance. A cheap router can be expensive if it launches a dozen unnecessary specialists.
