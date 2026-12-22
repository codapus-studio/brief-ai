---
title: "Coder Agent Relay separates cloud-agent orchestration from workspace execution"
date: "2026-12-22"
importance: "C"
editorialType: "News"
topic: "AI"
summary: "Coder's 15 December release makes Agent Relay generally available for selected cloud coding agents on self-hosted workspaces. The service provider still runs the model and coordinates the session, while code and commands execute on the customer's infrastructure. The workspace is removed at session end. This is worth reading when designing isolated agent environments, especially if you need to preserve evidence after teardown. Hosting the execution environment yourself does not mean model inference or all context stays on your infrastructure."
evidence: "15 December 2026 GA announcement; requires Coder Premium and supported provider plans. Included as an engineering reading, not a new release today."
source:
  title: "Coder: Agent Relay changelog"
  url: "https://coder.com/changelog/agent-relay"
---

## What remains after a session?

Coder describes per-session workspaces associated with users and audit records. Before adopting this pattern, decide which artifacts and logs must outlive the workspace. A reviewed code diff, its commit identity and the result of a test may be needed after the environment disappears.

The announcement describes availability and architecture, not independent measurements of isolation or audit completeness. Check the provider's context handling and the workspace's actual network and tool permissions separately.
