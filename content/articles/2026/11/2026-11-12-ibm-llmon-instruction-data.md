---
title: "IBM experiments with making instruction and data boundaries visible to models"
date: "2026-11-12"
published: "2026-12-03"
importance: B
editorialType: Research
topic: AI
summary: "IBM’s LLMON uses model-recognisable markup to distinguish instructions, structured data and other pieces of a long context. The release includes two experimental Granite checkpoints trained to read and produce that format. It is an example of co-designing the representation and the model rather than expecting ordinary JSON punctuation to communicate intent. These preview models do not turn formatting into an authorization boundary or remove the need for enforcement outside the model."
seoDescription: "IBM’s LLMON uses model-recognisable markup to distinguish instructions, structured data and other pieces of a long context."
evidence: "Archive reading · IBM research write-up and experimental preview checkpoints."
source:
  title: "IBM Granite: LLMON in Granite 4.1"
  url: "https://huggingface.co/blog/ibm-granite/llmon-an-llm-native-markup-language-now-in-granite"
---

## Engineering takeaway

Evaluate parsing success and task accuracy separately, then test your application’s access controls independently of which context markup the model uses.
