---
title: "Graph-based agent memory shows what compaction removes"
date: "2026-12-28"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "A preprint from University of Wisconsin–Madison researchers treats agent memory compaction as edits to an explicit graph of previous interactions. On 38 matched function-calling tasks, one policy completed 27 tasks compared with 25 for full history while reducing cumulative executor tokens by 33.4%. Other policies lost successes in some domains, and the token count excludes the computation used to select edits. The interesting question is which evidence an agent can afford to forget."
evidence: "22 December 2026 arXiv preprint by Bofeng Cao and colleagues; matched 38-question study on BFCL, with separate fixed-point pilot; not a production or cross-benchmark validation."
source:
  title: "Bofeng Cao et al.: Glass-Box Your Compaction"
  url: "https://arxiv.org/abs/2612.37982"
support:
  - title: "Full paper: Section 4.3 and Appendix E"
    url: "https://arxiv.org/html/2612.37982v1#S4.SS3"
  - title: "AI Brief: evaluating AI agents"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## A shorter prompt is not necessarily cheaper work

A normal compaction mechanism may summarize a long conversation without recording exactly what information disappeared. This paper represents earlier interactions using graphs, so a deletion or merge has an identifiable history entry.

In the 38-question study, two policies that organize information by objects or by state used 35% and 33.4% fewer executor tokens respectively. The former matched the full-history baseline's 25 successful tasks and the latter reached 27. The dependency-based policy saved 38.8% but completed only 22. All three performed worse on travel tasks. The state-based method also consumed 17% more tokens on filesystem tasks despite matching the baseline's success count.

The comparisons use different execution protocols and exclude the local scoring model's compute. They do not prove that graph representation alone causes the improvement.

## Research deep dive

The separate pilot includes a case where an agent discarded an exact diff and authentication information. It recovered the missing information by repeating work, requiring four calls instead of two or three for another edited history. Both succeeded in three repeats. This is a useful diagnostic example, not a causal comparison of matched memory sizes.

For a real agent, compare task completion, retained evidence, repeat tool calls and total cost after compaction. Test a case where an old observation is needed for a later approval or write. Store authoritative receipts and approved changes separately from model memory.
