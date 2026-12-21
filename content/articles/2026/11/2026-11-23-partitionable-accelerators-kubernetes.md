---
title: "Kubernetes previews stable scheduling for partitionable accelerators"
date: "2026-11-23"
published: "2026-12-03"
importance: B
editorialType: News
topic: AI
summary: "The upstream preview expected Kubernetes v1.38 to make support for partitionable devices stable. A Dynamic Resource Allocation driver can describe whole accelerators and smaller slices, while the scheduler avoids allocations that cannot fit on the same device. Try overlapping whole-device and slice requests and check what each pod actually gets. The preview didn’t establish support in a particular managed cluster or driver."
seoDescription: "Kubernetes’ November release preview says support for partitionable devices is expected to graduate to stable in v1.38."
evidence: "Archive reading · Upstream Kubernetes preview, not confirmation of release."
source:
  title: "Kubernetes Blog: Kubernetes v1.38 Sneak Peek"
  url: "https://kubernetes.io/blog/2026/11/23/kubernetes-v1-38-sneak-peek/"
---

## Engineering takeaway

List the legal shapes for one accelerator and make a test that intentionally requests overlapping whole and sliced claims. Verify both scheduling decisions and what the device driver exposes to each pod.
