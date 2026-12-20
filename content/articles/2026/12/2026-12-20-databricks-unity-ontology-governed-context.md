---
title: "Databricks opens Unity Ontology in Unity Catalog OSS"
date: "2026-12-20"
importance: B
editorialType: News
topic: "AI"
summary: "Databricks announced that its renamed Unity Ontology is open source in Unity Catalog OSS. The idea is to share metric definitions and business context across agents instead of rewriting them in each system prompt. Databricks says the managed service inherits governance from Unity Catalog and lets compatible agents submit proposed context changes. An open representation does not by itself port the same identity, permissions and review workflows to another deployment."
seoDescription: "Databricks separates shared business context from the model and describes governance, stewardship and portability in Unity Ontology."
evidence: "First-party announcement dated 16 December; the managed Ontology Manager was announced as generally available."
source:
  title: "Databricks: Introducing Unity Ontology"
  url: "https://www.databricks.com/blog/introducing-unity-ontology-open-governed-context-layer-enterprise-ai"
support:
  - title: "Databricks: Ontology Manager and stewardship"
    url: "https://www.databricks.com/blog/introducing-ontology-manager-control-plane-your-enterprise-ontology"
---

## What changed

Unity Ontology is the successor name to Genie Ontology. Databricks describes domain stewardship and governed access alongside the underlying data. The separate Ontology Manager is the management interface in the Databricks service; check which capabilities are actually available in a standalone environment before planning a migration.

## A practical acceptance test

Create one metric with an approved owner and a source restricted to one role. Check that the approved role receives the correct definition and that a second role does not receive restricted details via snippets, search or references. Then submit a proposed definition change and verify it cannot replace the approved version without the intended review.
