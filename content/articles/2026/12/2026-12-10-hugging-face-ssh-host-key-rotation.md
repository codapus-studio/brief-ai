---
title: "Hugging Face's SSH rotation exposes a CI trust-store edge case"
date: "2026-12-10"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "Hugging Face documented a 9 December SSH host-key rotation for Hub Git, Spaces and Jobs, including a hybrid post-quantum host key. It also updated the guidance after finding that older OpenSSH tooling could reject a known-hosts file containing the new key type. The operational lesson is to check the SSH client inside CI runners and build images, not just on a developer laptop. HTTPS and token-based access are not affected by this SSH change."
seoDescription: "Hugging Face documents a post-quantum SSH host-key rotation and a compatibility trap for older OpenSSH clients in CI."
evidence: "Hugging Face platform engineering write-up, updated 9 December"
source:
  title: "Hugging Face: Post-quantum SSH on the Hub"
  url: "https://huggingface.co/blog/ssh-post-quantum"
---

## Engineering reading: rehearse key rotation in the runner

An SSH host key identifies the server. It is distinct from the key a user or workload presents to authenticate and from the mechanism that establishes a session secret. Hugging Face's update separates those changes and explains why older client versions need different known-hosts entries.

## A practical compatibility check

Inventory SSH remotes used by your jobs and run a read-only connection check inside the same runner image that performs checkout. Use the provider's published fingerprints and the documented procedure for the client version. Record the expected identity as part of the rollout. A passing HTTPS checkout is not evidence that the SSH path works.
