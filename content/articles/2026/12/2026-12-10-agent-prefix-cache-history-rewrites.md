---
title: "Why a resident KV cache can still miss after an agent rewrites its history"
date: "2026-12-10"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "An agent can miss its prompt cache for two reasons: the old state was removed, or the new prompt changed tokens near the start. In a preprint covering 100 live SWE-bench tasks, keeping the history stable cut prompt processing per call by 40%, with no measurable change in task success. That isn’t a 40% improvement in response time. Before buying more memory, check whether your harness is sending prefixes the model can reuse."
seoDescription: "A serving study separates KV eviction from agent prompt rewrites and tests whether stabilizing history reduces repeated prefill."
evidence: "Preprint, public trace replays and a live SWE-bench experiment"
source:
  title: "Malvankar and Castro: Residency Is Not Enough"
  url: "https://arxiv.org/abs/2612.11419"
support:
  - title: "vLLM: Automatic Prefix Caching"
    url: "https://docs.vllm.ai/en/latest/features/automatic_prefix_caching/"
  - title: "Preprint v2: full experiments and limitations"
    url: "https://arxiv.org/html/2612.11419v2"
---

## Research deep dive: two different cache misses

The KV cache stores intermediate model state. Prefix caching can reuse state for the beginning of a prompt until its token sequence changes. Memory pressure can remove state that would otherwise be reusable; an edit near the beginning can make retained state irrelevant. The paper, submitted 7 December and revised 8 December, tests delaying or grouping rewrites alongside a scheduler that preserves cache residency.

## Try it on a small replay

Compare append-only turns and otherwise equivalent turns where a stable early field changes. Record reused prefix tokens, prefill time and task outcomes separately. A bigger cache should help with eviction, not restore exact-prefix matching after a rewrite. Don't treat failure to detect a task-success difference in the paper's sample as proof that history changes are harmless for every workflow.
