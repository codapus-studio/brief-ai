---
title: "Cloudflare moves provider credentials out of Worker code"
date: "2026-12-17"
importance: B
editorialType: News
topic: AI
summary: "Cloudflare introduced Workers bindings for federating to external services without exposing the underlying tokens to application code in the credential-injecting path. The runtime can obtain and attach the external credential when making an authorized request. This reduces the places where a token can leak, but it does not stop code from exercising permissions granted to the binding. The distinction matters for inference providers and other services called from an application."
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
