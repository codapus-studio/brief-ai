---
title: "Modal extends workspace access controls and audit logs"
date: "2026-12-27"
importance: "C"
editorialType: "News"
topic: "AI"
summary: "Modal has made role-based access controls and audit logs available across all workspace plans. Single sign-on and automated user provisioning through SCIM are available on Team and Enterprise. For teams running AI agents in isolated environments, this gives a clearer way to separate service identities, secrets and resources. The announcement describes availability, not an independent security audit."
evidence: "23 December 2026 Modal product announcement; plan-specific feature availability, not independent validation."
source:
  title: "Modal: Expanding Availability of RBAC, Audit Logs, SSO, and SCIM for Modal Workspaces"
  url: "https://modal.com/blog/expanding-availability-of-rbac-audit-logs-sso-and-scim-for-modal-workspaces"
---

## What changed

Restricted environments can be created with no default access for unrelated workspace members or service users. The announcement also makes audit logs available through the UI, SDK and CLI. Single sign-on and SCIM are offered on Team and Enterprise; SCIM requires SAML SSO configuration. Individual environment budgets remain a Team or Enterprise feature.

## A practical security check

When running an agent on a shared compute platform, give it a dedicated workload identity with access only to its test environment. Verify that it cannot read another environment's secrets, and inspect the audit record for both successful and rejected operations. Check the actual audit coverage and retention for the chosen plan. Access control limits the permitted operations; logging helps investigate activity afterwards. Neither is a substitute for application-level authorization.
