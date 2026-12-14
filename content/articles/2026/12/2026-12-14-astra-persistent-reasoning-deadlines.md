---
title: "OpenAI adds a deadline-based reasoning beta to GPT-6.3 Astra"
date: "2026-12-14"
importance: A
editorialType: News
topic: AI
summary: "OpenAI released GPT-6.3 Astra on 11 December and separately introduced persistent reasoning in beta in the Responses API. Instead of choosing a fixed reasoning effort, an application can give the model a goal and a deadline of up to 24 hours for a turn. That makes long-running investigation possible without making the model a durable workflow engine. Applications still need to decide how to resume, budget, cancel and validate the job, and which actions require approval. A longer deadline does not guarantee a better answer or successful completion."
seoDescription: "OpenAI released GPT-6.3 Astra on 11 December and separately introduced persistent reasoning in beta in the Responses API."
evidence: "First-party model release and API beta announcement; no independent quality or reliability claim."
source:
  title: "OpenAI API changelog · 11 December"
  url: "https://developers.openai.com/api/docs/changelog"
support:
  - title: "Persistent reasoning guide"
    url: "https://developers.openai.com/api/docs/guides/persistent-reasoning"
---

Treat a background model response as a dependency of the workflow, not as the system of record. Store the request identifier and the reason it started. Decide what to do if the response stops early, exceeds the application’s budget, or returns an answer without the evidence the task requires.

## What to verify

Compare a short ordinary request and a deadline-based run on the same read-only task. Record time, billed usage, completion status and whether the answer is supported. Give both the same tool access; approval for side effects belongs outside the model.
