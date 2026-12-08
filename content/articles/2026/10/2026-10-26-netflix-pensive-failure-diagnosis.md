---
title: "Netflix makes AI failure diagnosis inspectable"
date: "2026-10-26"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "Netflix built Pensive AI to diagnose failed data and ML workloads whose useful signals may be scattered across logs. It grew out of an earlier rule-based system that worked well for known failures but needed manual maintenance for unfamiliar cases. The write-up separates finding evidence, diagnosing the failure and evaluating behaviour. That distinction helps platform teams avoid treating a fluent explanation as triage evidence or automatically executing its recommendation."
seoDescription: "Netflix built Pensive AI to diagnose failed data and ML workloads whose useful signals may be scattered across logs."
evidence: "Archive reading · Netflix production write-up and internal evaluation."
source:
  title: "Netflix TechBlog: Making Failure Diagnosis Reliable with Pensive AI"
  url: "https://netflixtechblog.com/making-failure-diagnosis-reliable-with-pensive-ai-6b0811a1c015"
---

## Engineering takeaway

For a sample of incidents, record the decisive log lines, the diagnosed cause and the proposed action as separate outputs. Score each separately and require independent approval for any remediation that changes state.
