---
title: "GitHub adds detectors for AI service credentials"
date: "2026-12-28"
importance: "C"
editorialType: "News"
topic: "AI"
summary: "GitHub added secret scanning patterns for Anthropic OAuth access and refresh tokens, OAuth client secrets and Baseten API keys on 26 December. The Anthropic patterns are now covered by default when push protection is enabled. GitHub also notifies Baseten about matching keys in public repositories. This closes some specific gaps but does not replace credential isolation, short-lived credentials or rotation."
evidence: "26 December 2026 official GitHub Changelog; feature coverage announcement rather than measured detection recall."
source:
  title: "GitHub Changelog: Secret scanning adds Anthropic and Baseten detectors"
  url: "https://blog.github.com/changelog/2026-12-26-secret-scanning-adds-anthropic-and-baseten-detectors/"
support:
  - title: "GitHub Docs: secret scanning"
    url: "https://docs.github.com/en/code-security/concepts/secret-security/secret-scanning"
---

## Check the coverage, not just the setting

The update adds patterns for several services. The newly enabled default push-protection patterns cover Anthropic OAuth credentials; Baseten participates in public-repository partner notifications. Public repositories receive these updates for free, while organization-owned private and internal repositories require GitHub Secret Protection.

A repository scanner and a push guard are different protections. Neither covers every way an agent might expose credentials, such as logs or a response sent outside the repository. Review CI and runtime credential handling separately. If a valid credential has already been exposed, revoke or rotate it rather than relying on deletion from the current branch.
