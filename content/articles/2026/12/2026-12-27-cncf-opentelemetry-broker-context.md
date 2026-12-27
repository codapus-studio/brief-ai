---
title: "Test trace propagation across your agent message queues"
date: "2026-12-27"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Signadot tested nine OpenTelemetry instrumentation setups against Kafka and RabbitMQ and found that five lost either trace continuity or baggage on at least one broker. In the tested .NET configuration, RabbitMQ preserved the trace but lost baggage, while Kafka started a new trace and lost baggage. This is a practical test for agent workflows that send work to background workers. The results depend on the exact client libraries and instrumentation versions, and a new trace may still be connected legitimately through span links."
evidence: "25 December 2026 CNCF member engineering post by Joe Horsnell; nine versioned relay configurations, containerized brokers, published raw-header results."
source:
  title: "Joe Horsnell, Signadot: When OpenTelemetry context survives a message broker, and when it doesn’t"
  url: "https://www.cncf.io/blog/2026/12/25/when-opentelemetry-context-survives-a-message-broker-and-when-it-doesnt/"
support:
  - title: "Pinned context propagation test results"
    url: "https://github.com/signadot/context-propagation-matrix/releases/tag/run-2026-12-14.2"
  - title: "OpenTelemetry messaging span conventions"
    url: "https://opentelemetry.io/docs/specs/semconv/messaging/messaging-spans/#consumer-spans"
---

## The queue boundary is easy to overlook

The experiment sends known trace and baggage headers into a relay and examines the outgoing headers. Eight of nine setups published both kinds of header to both brokers. The consumer path was more variable. Java and Node.js passed the tested cases without application changes, while the successful Go and Rust manual setups explicitly propagated the context.

The .NET results apply to automatic instrumentation version 1.20.0. The relay sends its next request directly inside the message handler, so handing work off to another thread or background job introduces a boundary that was not tested.

## Engineering reading

For an agent that delegates a task through a queue, compare the producer span, the worker span and their links, then verify the next tool-request span. Check preserved baggage separately. Pin versions and repeat the same test for an instrumentation upgrade. A different trace ID is not intrinsically an error if the causal relationship is preserved with span links.

Keep workflow IDs, durable action receipts and identity checks separate. Trace propagation helps explain what happened, but baggage is not trusted proof of authorization or that an external action completed.
