---
title: "HubSpot gives engineers and AI agents one infrastructure CLI"
date: "2026-12-24"
importance: "A"
editorialType: "Engineering"
topic: "AI"
summary: "HubSpot built a single command-line tool called hubs over its existing infrastructure APIs. It gives engineers and agents consistent commands, structured results, error codes, approval gates and access to task-specific instructions. In a read-only evaluation of 46 infrastructure questions with Claude Sonnet 5.5, HubSpot reports 99% correct answers using hubs versus 78% without it, along with substantially shorter runs. The interesting part is how the platform team measures improvements on every relevant pull request. Read-only accuracy does not establish that production writes are safe."
evidence: "22 December 2026 original engineering write-up by Ray Mattingly; internal comparative read-only eval and usage measurements."
source:
  title: "HubSpot Engineering: Pivoting to Headless Infrastructure"
  url: "https://hubspot.engineering/blog/pivoting-to-headless-infrastructure/"
support:
  - title: "AI Brief practical guide: evaluating source use"
    url: "https://ai.codapus.studio/guides/evaluating-ai-agents/"
---

## Engineering reading

The underlying services still own authorization. The CLI provides a consistent way to drive them, from a developer's laptop or an agent sandbox. Commands describe specific operations, expose structured failures and share rate limiting, auditing and risk-based approvals. Agent instructions are loaded only for the relevant area.

The evaluation ran three attempts for each question in three configurations: with the tool and skill, with the tool alone, and without the tool. Answers were checked against backend data rather than the CLI's answer. The team reports about one-third of the time and 18% lower cost per question for the improved setup.

## Try this on an internal platform

Start with read-only operations such as reporting effective access or finding a deployment's last successful revision. Give the CLI the same permissions as the underlying service, not a privileged shortcut. Build tests against known state and include incomplete data and transient errors. Test changes to the CLI and guidance together.

Do not remove backend authorization because an approval screen exists. HubSpot explicitly treats its additional approvals as reliability safeguards; the reported eval covers reads, not proof of write safety.
