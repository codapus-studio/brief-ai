---
title: "AWS Greenlight separates drafting an agent policy from checking it"
date: "2026-12-01"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "AWS introduced Greenlight to draft rules from material like runbooks and check agent behavior against formal representations of those rules. The distinction matters: an automated checker can enforce a rule as written without knowing whether the rule faithfully captures what the organization meant. It’s a useful architecture to study if you build agent platforms, especially where a wrong permission or missing exception can turn a confident verdict into a bad operational decision."
seoDescription: "AWS introduced Greenlight to draft rules from material like runbooks and check agent behavior against formal representations of those rules."
evidence: "Vendor announcement · Preview"
source:
  title: "Amazon’s announcement"
  url: "https://www.aboutamazon.com/news/aws/aws-greenlight-automated-reasoning-ai-agents"
support:
  - title: "AWS re:Invent technical overview"
    url: "https://aws.amazon.com/blogs/aws/aws-builds-for-more-ambitious-agents/"
---

## What to verify

Review generated rules as code. Create cases that should be allowed, denied, and escalated because evidence is missing. Then check whether the enforcement point actually intercepts the external action, not just whether a test prompt received the right answer.
