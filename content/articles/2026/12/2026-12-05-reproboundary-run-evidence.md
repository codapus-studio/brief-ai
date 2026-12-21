---
title: "ReproBoundary checks whether coding agents actually ran the experiment"
date: "2026-12-05"
importance: A
editorialType: Research
topic: AI
summary: "ReproBoundary gives coding agents a fixed budget to reproduce an AI experiment. It checks which steps actually ran and recomputes the numbers from the outputs. Only 23.9% of 423 runs met the authors' success criteria across nine model-and-agent configurations. I'd use the same split in a pipeline: verify the required work ran, and verify the result independently. The 47 research tasks don't tell you the failure rate for coding agents in general."
seoDescription: "ReproBoundary checks agent traces and independently recomputes results to see whether coding agents reproduced research experiments."
evidence: "Research preprint · Submitted 2 December; controlled reproduction tasks with frozen evaluators."
source:
  title: "Sun et al.: ReproBoundary"
  url: "https://arxiv.org/abs/2612.03381"
---

## Borrow the verification pattern

Pick a fixture whose output can be recomputed by a runner the agent cannot change. Require the trace to show the intended stage ran and require the independent checker to reproduce the reported number. Keep those signals distinct: a genuine run can still produce a wrong result, and a correct-looking number can arrive without a valid run. The paper is a preprint and its task construction used model assistance under human review.
