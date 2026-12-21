---
title: "PostHog starts CI investigations with deterministic detectors"
date: "2026-12-19"
importance: C
editorialType: Engineering
topic: "AI"
summary: "PostHog starts its CI investigations with three fixed queries instead of asking an agent to look for anything unusual. They flag failures that pass on a same-commit rerun, ongoing failures on the default branch and slower workflows. An agent investigates and can propose a fix. In one example a job dropped from 51 to 33 seconds; the write-up doesn't claim the whole pipeline was that much faster."
seoDescription: "A PostHog engineering read on detecting flaky checks and slow workflows with fixed queries before handing incidents to an agent."
evidence: "Original engineering report by Raúl Negrón-Otero, 28 October; selected as an evergreen read, not current news."
source:
  title: "PostHog Engineering: How we made our CI self-driving"
  url: "https://posthog.com/blog/self-driving-ci"
---

## Engineering reading: 28 October

PostHog ingests pull requests, workflow runs and jobs into a queryable store rather than repeatedly polling GitHub for completed runs. The engineering team and its agents then use the same underlying data. One investigation found that a dry-run job installed the whole workspace even though the check did not require it.

## What to try

Start with one read-only detector. A failed job followed by a passing rerun on the same commit is a lead, not proof the test itself is flaky: runners and external dependencies can change between attempts. Put both run references in the incident record and ask for evidence before proposing a fix. Measure false reports as well as time saved on the cases you accept.
