---
title: "PostHog starts CI investigations with deterministic detectors"
date: "2026-12-19"
importance: C
editorialType: Engineering
topic: "AI"
summary: "In an October engineering write-up, PostHog describes giving an agent evidence from three fixed CI queries, rather than asking it to look for anything unusual. The queries flag same-commit failure followed by a successful rerun, persistent failures on the default branch and slower workflows. An agent investigates those findings and can propose a pull request. One optimization cut a single job from 51 to 33 seconds, not the entire CI pipeline."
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
