---
title: "LangChain maps evaluator citations back to original agent traces"
date: "2026-12-18"
importance: B
editorialType: Engineering
topic: "AI"
summary: "LangChain’s raven-1 design ranks chunks of a long agent trace, sends selected excerpts to a second model, and points its citations back to the original trace. In its internal evaluation covering 23,767 question-and-answer pairs from six agents, 74.8% of returned evidence spans matched references. That measures agreement for spans the evaluator returned, not whether it retrieved every relevant span or answered correctly. For engineers building evaluation pipelines, the useful design is keeping citations auditable even after compressing the input."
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
