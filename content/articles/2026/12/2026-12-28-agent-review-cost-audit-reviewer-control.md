---
title: "Does a second agent review really add value?"
date: "2026-12-28"
importance: "B"
editorialType: "Research"
topic: "AI"
summary: "Researchers from UCLA and AWS tested the cost of review and consensus in an open-source agent system using 960 multiple-choice questions. A Kimi agent scored 80%, and having Claude review its answers raised this to 87.7%. The same reviewer achieved 87.3% without seeing the Kimi response, at around half the estimated model cost. The controlled comparison is useful for designing evaluation experiments, although these questions did not involve external tools."
evidence: "22 December 2026 arXiv preprint by Aaron Shen and Alfred Shen; 960 MMLU-Pro questions, one group run per question; reported model list-price costs."
source:
  title: "Aaron Shen and Alfred Shen: A Cost Audit of Model Calls, Consensus and Review in an Open-Source Agent System"
  url: "https://arxiv.org/abs/2612.40969"
support:
  - title: "Full paper: review controls and Table 4"
    url: "https://arxiv.org/html/2612.40969v1#S5.SS2"
  - title: "Earlier controlled comparison of single- and multi-agent systems"
    url: "https://ai.codapus.studio/articles/2026-12-24/additional-agents-controlled-comparison/"
---

## Add the right control

A review can appear to work just because the reviewer is stronger than the first model. The useful comparison is not only the draft against the reviewed answer. It is also the reviewer working independently against the reviewer seeing the draft.

The reported difference between the two reviewer configurations was 0.4 percentage points, with a paired 95% confidence interval from −0.8 to +1.7 points. Of the 102 incorrect Kimi answers corrected by review, 92 were also answered correctly when Claude did not see Kimi's answer. Review also damaged 28 originally correct answers.

Estimated model cost was 2.16 US cents per question for the full review and 1.07 cents for review without the draft. A direct Claude call cost 0.48 cents. These are model costs from the experiment, not an infrastructure bill.

## Research deep dive

Test three variants on the same held-out tasks: a cheaper model alone, a stronger model alone, and a cheaper draft followed by the stronger reviewer. Record which errors were fixed and which correct outputs were broken, as well as the cost of accepted results. Include a fourth variant if you want to test verification-only instructions. That prompt was not studied here, and the findings do not rule out review using independent evidence or specialized tools.
