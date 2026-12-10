---
title: "Why a resident KV cache can still miss after an agent rewrites its history"
date: "2026-12-10"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "A preprint by Abhishek Malvankar and Paul Castro separates two reasons for cache misses in agent serving: the old state was evicted, or the next prompt changed earlier tokens. The authors report 40% less prompt processing per call with their history stabilizer across 100 live SWE-bench tasks, with no measurable change in task success in that experiment. This is not a measured 40% response-time improvement. Before buying cache capacity, the paper gives operators a reason to check whether their harness is sending stable prefixes at all."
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
