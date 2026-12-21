---
title: "incident.io reviews agent skills after an incident is resolved"
date: "2026-12-13"
importance: C
editorialType: Engineering
topic: AI
summary: "incident.io reviews the agent skills used in an incident after responders have worked out what happened. A skill can run without error and still send the agent to an old dashboard or give it conflicting instructions. The review shows operators why a skill got its rating. The company describes how it works internally, but doesn’t report a reduction in incident duration or show that the evaluator catches every bad instruction."
seoDescription: "incident.io reviews agent skills after an incident is resolved. AI Brief explains the engineering implications and limits."
evidence: "Dated engineering reading, 3 December; first-hand design account without quantified impact."
source:
  title: "incident.io · Runbooks rot. Your agent’s skills will too."
  url: "https://incident.io/blog/runbooks-rot-your-agents-skills-will-too"
---

The design moves evaluation to a point where responders often have better evidence about what happened. It also distinguishes usefulness from invocation: a skill that ran successfully might have sent the agent to a retired dashboard or down an irrelevant path.

## Engineering reading

Save the skill version alongside the incident trace. After resolution, review which instruction uncovered useful evidence, which was irrelevant and which led the agent in the wrong direction. Keep an unknown label for incidents whose cause remains disputed; a closed incident is not necessarily a verified explanation.
