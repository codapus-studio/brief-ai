---
title: "Azure Foundry hosted agents can now run on your own AKS cluster"
date: "2026-12-09"
importance: A
editorialType: News
topic: AI
summary: "Microsoft opened a public preview that runs Foundry hosted agents on AKS clusters you manage. Foundry still handles deployment and authenticated calls; your team looks after the cluster, network and dedicated node pool where sessions run. You keep the Foundry API, but you don’t get a self-hosted control plane. The preview needs container images rather than source deployments and doesn’t support memory snapshots."
seoDescription: "Azure Foundry now previews hosted agent sessions on customer-managed AKS. See who owns deployment, networking, isolation and capacity."
evidence: "Microsoft Foundry announcement, 7 December 2026; public preview, not GA."
source:
  title: "Microsoft Foundry: Hosted agents on your own AKS cluster"
  url: "https://devblogs.microsoft.com/foundry/hosted-agents-on-your-own-aks-public-preview/"
support:
  - title: "Microsoft Learn deployment quickstart"
    url: "https://learn.microsoft.com/en-us/azure/foundry/agents/quickstarts/quickstart-hosted-agent-own-aks"
  - title: "Microsoft Learn responsibility and feature matrix"
    url: "https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-own-aks"
---

## Where the responsibility changes

Foundry keeps the management and invocation plane. Each session runs as a pod within a lightweight VM on a dedicated agent node pool. The cluster owner is responsible for node capacity, network rules, registry, storage and identities. AKS infrastructure is billed from deployment; Microsoft says separate Foundry hosting billing will start during preview and will be announced first.

## What to verify in a staging cluster

Pick one private HTTPS tool and one model endpoint. Confirm the pod can reach both with the intended identity, then remove the tool permission and verify the call is denied. Separately test what happens when the agent pool fills. Invocation, network access, authorization and available capacity have different owners and should have separate checks.
