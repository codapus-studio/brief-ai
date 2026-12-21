---
title: "AWS Greenlight separates drafting an agent policy from checking it"
date: "2026-12-01"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "AWS's Greenlight preview separates writing an agent policy from checking whether an action follows it. It can draft rules from runbooks and check behaviour against a formal version of those rules. The checker can apply a rule consistently and still enforce the wrong policy if the rule leaves out an exception. I'd review the generated rules like code and check that enforcement happens where the tool takes the action, not just in the agent's reply."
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
