---
title: "Nebius Echo adds a plan-and-confirm infrastructure builder"
date: "2026-12-16"
importance: B
editorialType: News
topic: AI
summary: "Nebius Echo's Builder mode draws up a cloud change and asks you to confirm before applying it. Nebius says it's on by default in the console; the Builder API is still planned. I'd want to see whether the operations applied match the exact plan I reviewed, especially if something changes in between. The announcement doesn't establish safe retries or rollback."
seoDescription: "Nebius introduced Echo Builder mode for turning a cloud objective into a multi-step plan and applying it after user confirmation."
evidence: "Nebius’s release announcement establishes the described console flow, not drift protection, idempotency or rollback guarantees."
source:
  title: "Nebius: Builder mode for infrastructure"
  url: "https://nebius.com/blog/posts/nebius-echo-builder-mode"
---

## What the source shows

The distinction is between proposing infrastructure and mutating it. A human review can only cover the actions the reviewer can actually see. Do not infer from a confirmation button alone that the apply path is pinned to the same plan or that partially applied changes can be automatically reversed.

## What to check

When comparing it with an infrastructure-as-code pipeline, check whether you can tie the applied operations to the reviewed plan, see partial outcomes and retry without creating duplicate resources.
