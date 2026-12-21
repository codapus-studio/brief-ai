---
title: "How to benchmark LLM inference for real traffic"
date: "2026-12-21"
summary: "A model server can produce more tokens per second and still leave more users waiting. This guide compares two deployments on the same traffic and counts how many answers are both on time and usable. It also shows how to calculate cost per accepted result, and why the cheaper option can still fail your release target."
seoDescription: "Benchmark LLM inference with realistic traffic, first-token latency, goodput and cost per accepted result. Includes a worked example."
sources:
  - title: "vLLM: benchmark metrics and reporting"
    url: https://docs.vllm.ai/en/stable/benchmarking/cli/
  - title: "AMD ROCm: One Model, Two Service-Level Objectives"
    url: https://rocm.blogs.amd.com/artificial-intelligence/glm53-wideep-mi300x/README.html
  - title: "AWS: Numeric targets for SageMaker inference recommendations"
    url: https://aws.amazon.com/blogs/machine-learning/set-numeric-targets-in-amazon-sagemaker-ai-inference-recommendations/
---

## Start with the decision

Say you're choosing between two deployments for a support assistant. You want the first token within one second, an average of at most 50 milliseconds per output token after the first, and the full answer within five seconds. Decide what makes an answer useful too. For example, it must have the required fields and use the correct policy for a labelled question. For a batch job, you might care more about the completion deadline and cost per usable record than the first token.

Send both deployments the same mix of short questions, large prompts with retrieved documents, and conversations with several turns. Keep the model revision, tokenizer, quantization and output limits fixed unless you're testing one of them. Record the hardware, replica count, batching, cache state and runtime version. Replay the same arrival times rather than waiting for one answer before sending the next request. If the client waits, a slow server can make the test send less traffic. Test warm caches and cold starts separately.

## Measure from the caller

- **Time to first token (TTFT):** the time from sending the request to receiving the first generated token. That includes queue and network time inside your measurement boundary.
- **Time per output token (TPOT):** for answers longer than one token, subtract TTFT from the full response time and divide by the number of tokens after the first. This is an average. If long pauses matter, measure the gaps separately.
- **End-to-end latency:** the time from sending the request to the last output token in this test. Say whether your production measurement also includes retries, a client queue or tool calls. Report the median and slower percentiles by request type.
- **Throughput and goodput:** tokens per second tells you how much the server generated. Requests per second that met every latency target tells you how much it served on time. Count usable, on-time answers as a separate measure. You can't work out that joint pass rate from three separate p95 figures.

## Worked example: the faster endpoint loses

These numbers are made up to show the calculation. Neither deployment was benchmarked. Both receive 600 requests in the first 115 seconds of a 120-second scoring window, so even the last request gets the five-second deadline. Warm-up is outside the scoring window. Failed, timed-out and unfinished requests stay in the denominator. The cost covers allocated serving capacity for the whole window.

| Metric | A | B |
| --- | ---: | ---: |
| Requests sent | 600 | 600 |
| Completed successfully | 570 | 588 |
| Output tokens generated | 96,000 | 84,000 |
| Met all three latency limits | 420 | 504 |
| Met the limits and passed the quality check | 378 | 480 |
| Serving cost for the window | €1.20 | €1.32 |

A generates **800 output tokens/s**, versus **700** for B. But B meets all latency targets for **84%** of requests, versus **70%** for A. B also delivers **4.00 usable, on-time answers/s** compared with **3.15** for A. To get cost per thousand accepted answers, divide the serving cost by the accepted answers and multiply by 1,000. That's **€2.75 for B** and **€3.17 for A**.

B is the better choice here, but if 95% of requests must meet every latency limit, **neither option passes**. That's the number I'd take into a release review, not the higher token rate.

## Make it a release check

Check correctness on labelled inputs before spending time on a load test. Then run the same traffic against the candidate and the baseline, and keep the result for each request. Set your error, latency and cost limits before the run. Repeat around the expected peak and check which sorts of requests miss. Include idle capacity and retries in the real cost. For an agent, divide by accepted tasks, not by model calls.

**Related reading:** [AMD's session-affinity test](https://ai.codapus.studio/articles/2026-12-21/amd-glm-session-affinity/) shows a drop in first-token latency without much change in generation speed. [The SageMaker example](https://ai.codapus.studio/articles/2026-12-19/sagemaker-inference-recommendations-targets/) shows why a run at 16 concurrent requests doesn't prove the same latency at 48.
