---
title: "Anthropic tests how agent-team size changes time to result"
date: "2026-12-17"
importance: A
editorialType: Research
topic: AI
summary: "Anthropic reports that its most-used internal platform had roughly 43,000 agents running at a time by October. Separately, controlled tasks compared how quickly teams of different sizes reached the same quality target. In many of those experiments, larger teams got there faster, while smaller teams could eventually match them. For platform teams, the result suggests measuring elapsed time and total compute separately. The internal adoption numbers do not establish productivity gains, and the controlled results do not show that adding agents helps every workflow."
seoDescription: "Anthropic reports that its most-used internal platform had roughly 43,000 agents running at a time by October."
evidence: "First-party technical report combining internal observational data with controlled task experiments."
source:
  title: "Anthropic Institute: Evidence from scaling agents at Anthropic"
  url: "https://www.anthropic.com/institute/scaling-agents"
---

## What the source shows

The useful comparison is time to a fixed accepted result, not task count or the number of agents running. Larger teams can explore more paths in parallel, but some coordination costs do not appear in a simple answer-quality score.

## What to check

Hold the model, task and acceptance rubric constant. Compare one worker with several, then report wall-clock time, total compute and distinct accepted outputs. Track reviewer effort separately.
