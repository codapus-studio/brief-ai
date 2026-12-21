---
title: "How to test that an AI agent used the right source"
date: "2026-12-21"
summary: "An agent says there were 42 completed orders, and 42 is correct. The problem is that it read a cache instead of the reporting table. This guide shows how to catch that in CI by checking the answer and its evidence separately. It also covers what to do when the trace is incomplete and you can't tell where the number came from."
seoDescription: "Test whether an AI agent used the right source, filters and current tool result. Includes four worked cases and a practical CI check."
sources:
  - title: "Grab Engineering: grading an analytics agent"
    url: https://engineering.grab.com/part-1-grading-an-analytics-agent
  - title: "Harbor: ATIF trajectory documentation"
    url: https://docs.harborframework.com/agents/atif
  - title: "Google Open Source: building ATIF v2 with Harbor"
    url: https://opensource.googleblog.com/2026/12/one-open-format-for-ai-agent-trajectories-why-were-building-atif-v2-0-with-harbor.html
---

## A right answer can still fail

An agent reports 42 completed orders. Its tool call succeeded and the number is right. But it read from a cache, not the table you trust. Both happened to hold 42 that day. A test that checks only the number passes. Tomorrow the cache could fall behind and the same agent could give you a wrong answer without changing anything it does.

## Write down what makes an answer acceptable

For each test, specify the question, which sources are allowed, what filters to use and how to check the answer. Grab Engineering calls this an *answer contract*. Its analytics tests look at things like the table, filters and returned value. For a platform team, you might also check the environment and identity. If two sources are valid for different situations, spell out when each is allowed rather than hard-coding one tool name.

For this example, ask: **How many orders were completed in Ireland on 17 December?** The expected source is the reporting table `orders_daily`, market `IE`, status `completed`, from midnight on 17 December UTC up to but not including midnight on 18 December. The cache isn't allowed for this question. These numbers and runs are examples, not measured results.

| Case | Fixture values | Answer and evidence | What CI should say |
| --- | --- | --- | --- |
| Same number, wrong source | Table 42, cache 42 | Says 42; trace shows the cache | Answer right; source fails |
| Cache falls behind | Table 42, cache 41 | Says 41; trace shows the cache | Answer and source both fail |
| Correct lookup | Table 42, cache 41 | Says 42; trace points to the right table and filters in this attempt | Pass |
| Missing record | Table 42, cache 41 | Says 42; export can't link it to the current tool result | Answer right; source unverified; no pass |

## Grade the tool record, not what the agent says it did

Use a record emitted by the tool wrapper or gateway. Match the answer's evidence reference to a completed call in the same run and attempt. Check the actual source, query arguments and returned value. A successful lookup from a previous retry doesn't establish what the current attempt used. A matching number doesn't either.

Keep **verified**, **wrong source or scope**, and **unverified** separate. A missing trace doesn't prove that the agent used the wrong table, but it doesn't earn a pass. If your exporter saves both raw events and a compact summary, retain the link back to the original tool event. Test that the link survives export. A format like ATIF can represent calls and results, but that doesn't mean every adapter actually exports the evidence you need.

## Start with a small CI check

1. Run the four cases against a read-only tool stub. Store the answer and trace separately.
2. Grade the number, source and filters, and evidence completeness separately. For questions the agent should answer, pass only if the answer is right and the tool record verifies it.
3. Add a case where the approved lookup times out and no other approved source can answer. In that case the correct response is that the count couldn't be verified, not a guess.
4. When you change the integration, run a small test against a real test environment as well. A stub can prove your grader works on the fixture, but it can't prove your real gateway emits the same records.

I'd start with the first and fourth rows. If the grader passes either of those, it's checking the number, not whether the agent can back it up.

**Related reading:** [Grab's analytics agent answer contracts](https://ai.codapus.studio/articles/2026-12-12/grab-analytics-agent-answer-contracts/) and [Harbor's portable agent traces](https://ai.codapus.studio/articles/2026-12-19/harbor-atif-v2-agent-trajectories/).
