---
title: "incident.io tests an agent skill before it changes production behavior"
date: "2026-12-24"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "An incident.io engineering write-up shows how a branch-freeze skill is tested before it is deployed. Fresh agents run scenarios against expected checks, with writes blocked and some tools simulated. A vague instruction failed because an agent chose the wrong notification channel. The example is worth borrowing for operational runbooks and agent skills."
evidence: "21 December 2026 first-person engineering account by Oskar McDermott; worked example, not a comparative safety study."
source:
  title: "incident.io: How we test a skill before it goes live"
  url: "https://incident.io/blog/how-we-test-a-skill-before-it-goes-live"
support:
  - title: "AI Brief guide: test that an agent used the right source"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## A useful test before merging guidance

Treat a skill like other versioned automation. The example checks selection of the skill, human approval and the expected notification destinations. The team runs each scenario twice and also checks for overlapping skill descriptions.

For a platform team, write a small scenario where a request could match two runbooks. Test that the agent selects the correct one and requests the required approval. Use simulated writes so the evaluation cannot freeze a real branch. Verify the resulting state in a separate controlled test; following a sequence in a simulated environment does not establish production safety.
