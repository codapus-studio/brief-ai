---
title: "Cloudflare moves provider credentials out of Worker code"
date: "2026-12-17"
importance: B
editorialType: News
topic: AI
summary: "Cloudflare Workers can attach an external service token at runtime without passing the token to your application code on that path. That's useful when a worker calls an inference provider and the code doesn't need to handle the credential itself. The worker can still do whatever its binding allows. Hiding the token is one check; limiting what preview and production workers are allowed to do is another."
seoDescription: "Cloudflare moves provider credentials out of Worker code and what the evidence establishes."
evidence: "Cloudflare’s release write-up documents runtime-managed credentials; it is not an independent security assessment."
source:
  title: "Cloudflare: OIDC bindings for Workers"
  url: "https://blog.cloudflare.com/oidc-workers-bindings"
---

## What the source shows

There are two distinct decisions: whether application code can see a credential, and what actions the application can perform through a binding. Review provider permissions and separate preview from production even if the tokens themselves are hidden.

## What to check

Compare two designs for an inference app: one returns a credential to app code, the other attaches it at a trusted boundary. List what each app identity can still do and how each environment is isolated.
