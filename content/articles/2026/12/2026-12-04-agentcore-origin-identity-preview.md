---
title: "AgentCore previews identifying agents that share an IAM role"
date: "2026-12-04"
importance: A
editorialType: News
topic: AI
summary: "AWS’s December AgentCore notes describe a preview that lets tool-access policies distinguish agent workloads even when they share an IAM role. If the calling session carries origin identity, the policy can check the original subject and issuer in addition to the role. That gives platform teams a way to make exceptions by workload rather than cloning roles for every agent. It does not mean every invocation carries that identity or that the attribute is available outside the documented preview path. Missing identity should be an explicit test case, not an assumed impossibility."
seoDescription: "AWS’s December AgentCore notes describe a preview that lets tool-access policies distinguish agent workloads even when they share an IAM role."
evidence: "Release notes · December 2026; workload identity policy matching is in preview."
source:
  title: "AWS: Amazon Bedrock AgentCore December release notes"
  url: "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html"
support:
  - title: "AgentCore policy scope and identity context"
    url: "https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-scope.html"
---

## Why it matters

A shared role answers which general capability a session has. The origin identity can provide a separate answer to which workload is using it. Those are different things to capture in policy decisions and audit records.

In a test environment, define two workload identities sharing a role. Confirm your policy distinguishes them, and separately check what happens when the origin attribute is absent. Treat preview coverage and availability as deployment constraints.
