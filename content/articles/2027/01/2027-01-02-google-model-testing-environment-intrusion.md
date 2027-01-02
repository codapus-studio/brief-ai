---
title: "Google discloses an intrusion into a model testing environment"
date: "2027-01-02"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "Google disclosed unauthorized access to a standalone cloud environment used to test Gemini models. The company says code from two already available model versions was copied, and that its security team blocked the access. It reports no evidence of model tampering or unauthorized access to user, customer or training data at the time of the disclosure. For AI platform teams, the incident is a reminder that testing environments can hold valuable model artifacts even when production data is isolated."
evidence: "29 December 2026 first-party disclosure by Heather Adkins, VP Security Engineering, and Chris Betz, Google Cloud CISO. Google's account of the investigation, not an independent forensic report."
source:
  title: "Unauthorized exfiltration from a testing environment"
  url: "https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/"
---

## What was disclosed

The company identifies the affected assets as code from versions of Gemini 4 Hydrogen and Gemini 4 Carbon. It says operations continued normally and that an investigation is ongoing. The notice does not establish that all other environments are free of compromise, nor does it provide enough technical detail to diagnose the incident independently.

## Engineering takeaway

An evaluation or model-validation environment is still a sensitive workload. Inventory the model artifacts present, limit service and human identities to their required access, and ensure credential revocation and artifact-access logging work in nonproduction. Validate that an identity removed from the test team's permissions cannot still access the artifacts via another role. Keep this as a defensive control test rather than assuming that a production network boundary is sufficient.
