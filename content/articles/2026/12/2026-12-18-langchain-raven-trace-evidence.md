---
title: "LangChain maps evaluator citations back to original agent traces"
date: "2026-12-18"
importance: B
editorialType: Engineering
topic: "AI"
summary: "LangChain's raven-1 picks excerpts from a long agent trace and keeps links back to the full record. In an internal evaluation with 23,767 question-and-answer pairs from six agents, 74.8% of the evidence spans it returned matched the references. That's a useful check on the citations it gave, not a count of the evidence it missed or the answers it got right. If you shorten a trace for grading, make sure reviewers can still get back to the original event."
seoDescription: "How LangChain reduces long agent traces for evaluation while preserving links to the original evidence."
evidence: "First-party engineering report dated 16 December, with an internal evaluation and modeled cost comparisons."
source:
  title: "LangChain Labs: How we built raven-1 to evaluate million-token agent trajectories"
  url: "https://www.langchain.com/blog/how-we-built-raven-1-million-token-trajectories"
---

## Engineering reading

Nick Hollon and Eugene Yurtsev describe two passes: rank chunks against the questions, then answer and cite from the reduced trace. The citation points to a path in the full structured input. A worked example reduced 23,300 tokens to 1,400; that is not a general compression ratio.

## What to try

Score citation resolution, source identity and support for the claim separately. If two tools both return 42, a citation to the wrong tool should still fail. A deterministic check can verify the source and run even where a human or model is needed to interpret the excerpt.
