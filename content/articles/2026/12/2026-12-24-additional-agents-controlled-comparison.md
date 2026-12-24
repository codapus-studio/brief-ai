---
title: "Additional agents do not always beat an optimized single agent"
date: "2026-12-24"
importance: "A"
editorialType: "Research"
topic: "AI"
summary: "Researchers from Cambridge and Google Cloud AI Research compared optimized single-agent and multi-agent systems at controlled compute budgets. With Claude Sonnet 5 and Gemini 3.8 Flash, the single-agent systems matched or exceeded the multi-agent alternatives in the tested benchmarks, generally with lower cost. Older or weaker models sometimes benefited from fresh contexts, and parallel agents could reduce slow-tail completion times. The study also tests a strong coordinator with cheaper workers, showing why lower token costs and more agents do not automatically mean better results."
evidence: "17 December 2026 arXiv preprint; controlled architecture and compute-budget comparisons, not a universal result."
source:
  title: "Ruiz Luyten et al.: What Do Additional Agents Buy?"
  url: "https://arxiv.org/abs/2612.28759"
support:
  - title: "Full paper, including Appendix E.3 and Table 17"
    url: "https://arxiv.org/html/2612.28759v1"
  - title: "AI Brief practical guide: evaluate agent evidence"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## Research deep dive

A single agent can use tools, plan a sequence of steps and spend extra inference compute without coordinating separate workers. The study compares that stronger baseline with systems using multiple contexts across reasoning, automation, document research and software engineering. That matters more than a comparison with an unoptimized prompt.

## A concrete cost and latency comparison

In Appendix E.3, the authors tested Sonnet 5 as coordinator with Haiku 4.5 workers on BrowseComp-Plus. The same table provides the strong single-agent baseline:

| Setup | Accuracy | Mean cost per query | p90 completion time |
| --- | ---: | ---: | ---: |
| Mixed team, base budget | 50.0% | $0.49 | 557 s |
| Sonnet 5 single agent, base | 79.6% | $1.25 | 1,135 s |
| Mixed team, double budget | 66.8% | $1.51 | 1,037 s |

The cheaper team trades accuracy for lower cost and a shorter slow tail. Doubling its budget still falls short of the base single agent's accuracy. These are reported benchmark results, not current API pricing or predictions for other workloads.

## What to test before adding a worker

Build the best single-agent baseline first. Use the same tasks, tool access and verifier for both architectures. Compare accepted results per euro, p90 duration and failures, not just tokens. Parallelize tasks where independence is demonstrable; test separately whether fresh contexts improve quality. The paper does not settle every architecture or model pairing.
