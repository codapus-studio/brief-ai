---
title: "LinkedIn compresses Temporal workflow histories without breaking old readers"
date: "2026-12-27"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "LinkedIn runs a self-hosted Temporal platform that grew from roughly four million to over 100 million workflow executions per day in about a year. Engineers used database sharding for throughput and SDK-level payload compression to reduce storage demand. They report that compressed payload bytes were 83% smaller over three months. The important lesson for durable agent workflows is the deployment sequence: upgrade readers before changing writes, so older histories remain readable and writers can be rolled back safely."
evidence: "22 December 2026 first-party LinkedIn infrastructure case study; production codec metrics and observational storage change, not an AI workload benchmark."
source:
  title: "Varun Mohta: Scaling Self-Hosted Temporal at LinkedIn with Application-Layer Payload Compression"
  url: "https://www.linkedin.com/blog/engineering/infrastructure/scaling-self-hosted-temporal-at-linkedin-with-application-layer-payload-compression"
---

## Why payloads matter

Long-running workflows store their intermediate results in execution histories. LinkedIn added compression at the SDK boundary, using zlib only when the encoded payload actually shrinks. This also reduces the bytes transmitted and replicated. During the reported ramp quarter, the execution store grew from about 25.3 to 28.5 TiB while workflow volume increased roughly 15.8 times. Sharding and other operational changes matter too; compression alone is not the reason the deployment can handle 100 million executions.

## Keep the reader compatible

The decoder accepts both formats independently of the compression setting. LinkedIn deployed it throughout the reader fleet before enabling compressed writes. They also made decoding available to the UI and CLI so engineers could continue inspecting workflow histories. A size limit protects the decode path against excessive memory use.

## Engineering reading

An agent workflow can store tool outputs, model responses and intermediate decisions, all of which may accumulate over time. Try a small compatibility test with an old writer, a new writer, both history formats and a restarted worker. Verify decoding, replay and diagnostic access separately. Roll back the writer but keep the compatible reader in place. Measure bytes, processing time and recovery time with representative data. Do not retain sensitive tool outputs indefinitely just because compression makes them cheaper.
