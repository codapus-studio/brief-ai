---
title: "IBM experiments with making instruction and data boundaries visible to models"
date: "2026-11-12"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "IBM’s LLMON experiment gives models markup that distinguishes instructions from data and other parts of a long prompt. IBM released two experimental Granite checkpoints trained to read and produce it. It’s worth testing whether that helps the model interpret context and complete the task. Don’t mistake better parsing for better access control; permissions still have to be enforced outside the model."
seoDescription: "IBM’s LLMON uses model-recognisable markup to distinguish instructions, structured data and other pieces of a long context."
evidence: "Archive reading · IBM research write-up and experimental preview checkpoints."
source:
  title: "IBM Granite: LLMON in Granite 4.1"
  url: "https://huggingface.co/blog/ibm-granite/llmon-an-llm-native-markup-language-now-in-granite"
---

## Engineering takeaway

Evaluate parsing success and task accuracy separately, then test your application’s access controls independently of which context markup the model uses.
