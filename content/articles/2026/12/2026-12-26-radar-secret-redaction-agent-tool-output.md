---
title: "Redacting Kubernetes logs before an agent reads them"
date: "2026-12-26"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "Skyhook’s Nadav Erell compared eight open-source tools for removing credentials from logs and shell output before they reach an AI agent. The author’s tool hid 91% of benchmark secrets, but still missed some and has gaps in its agent hooks. The comparison is useful because it also measures how much legitimate diagnostic data is changed."
evidence: "22 December 2026 technical post, updated 24 December; author-built tool benchmark; synthetic examples and public logs; not independent security assurance."
source:
  title: "Nadav Erell: Redact secrets from logs and shell output before AI agents read them"
  url: "https://radarhq.io/blog/eight-secret-detection-tools-on-logs"
support:
  - title: "Redact source and tests"
    url: "https://github.com/skyhook-io/redact"
---

## Read-only access is not enough

An agent that cannot read Kubernetes Secrets might still see a password in an application's error log. The proposed tool filters command output and structured objects locally. Its benchmark covers credential detection, false positives and throughput.

The author reports that two leading tools removed 91% and 89% of test secrets, respectively, but changed five and 12,833 lines in a separate sample of 32,000 public log lines. The tests were constructed by the author, with their own tool's cases excluded during scoring. These results do not establish coverage for all credential formats.

## Engineering reading

Use a synthetic log with a fake credential, a harmless trace ID, a failed command and a streaming response. Check whether each is filtered before it reaches the model and whether any raw output is retained elsewhere. The post explicitly notes incomplete coverage of streaming, direct file access and failed MCP calls in the described integrations. Prefer filtering at the data boundary along with least-privilege access; redaction is not a replacement for either.
