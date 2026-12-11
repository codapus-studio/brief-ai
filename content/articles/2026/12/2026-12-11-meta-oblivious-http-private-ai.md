---
title: "How Meta separates client IPs from private AI request contents"
date: "2026-12-11"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Meta engineers describe how Oblivious HTTP helps route WhatsApp Private Processing requests without giving the processing gateway the user's network address. A third-party relay sees the source address and encrypted message, while the gateway decrypts the request but sees the relay as its network peer. Meta also describes using chunked delivery for streaming. The design splits what different parties can see; it does not eliminate timing or size metadata or turn the system into unconditional anonymity."
seoDescription: "Meta explains its use of Oblivious HTTP to separate source IPs from AI request contents while supporting streaming responses."
evidence: "First-hand engineering account and IETF protocol specification"
source:
  title: "Engineering at Meta: Oblivious HTTP"
  url: "https://engineering.fb.com/2026/12/10/security/oblivious-http-ohttp-raising-the-bar-for-privacy-at-meta/"
support:
  - title: "IETF RFC 9458: Oblivious HTTP"
    url: "https://datatracker.ietf.org/doc/html/rfc9458"
---

## Engineering reading: map who learns what

Start with two columns: the relay can see network identity and transport metadata, while the gateway receives the request content without the original client IP at that hop. Meta describes a separate issuance step for anonymous credentials. The separation is a design property across components, not a promise that content itself cannot identify a user.

## A review you can reuse

Draw the relay, gateway, application and their logs as separate boxes. Track where identity, plaintext, timing and request IDs are visible. Ask what becomes linkable if logs are pooled and what an extra network hop does to latency and reliability. The write-up explains the design, not an independent privacy or performance measurement.
