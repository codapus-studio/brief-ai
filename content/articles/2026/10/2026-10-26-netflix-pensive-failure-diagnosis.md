---
title: "Netflix makes AI failure diagnosis inspectable"
date: "2026-10-26"
published: "2026-12-03"
importance: A
editorialType: Engineering
topic: AI
summary: "Netflix built Pensive AI to diagnose failed data and ML jobs when the clues are spread across different logs. It grew out of a rules-based tool that handled familiar failures but needed manual work when something new turned up. The write-up separates finding evidence, naming the cause and evaluating the result. That’s useful for your own triage flow: a convincing explanation is not proof of the cause or permission to apply a fix."
seoDescription: "Netflix built Pensive AI to diagnose failed data and ML workloads whose useful signals may be scattered across logs."
evidence: "Archive reading · Netflix production write-up and internal evaluation."
source:
  title: "Netflix TechBlog: Making Failure Diagnosis Reliable with Pensive AI"
  url: "https://netflixtechblog.com/making-failure-diagnosis-reliable-with-pensive-ai-6b0811a1c015"
---

## Engineering takeaway

For a sample of incidents, record the decisive log lines, the diagnosed cause and the proposed action as separate outputs. Score each separately and require independent approval for any remediation that changes state.
