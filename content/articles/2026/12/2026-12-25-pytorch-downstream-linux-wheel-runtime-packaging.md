---
title: "PyTorch lets downstream Linux builds choose which runtime libraries to bundle"
date: "2026-12-25"
importance: "C"
editorialType: "Engineering"
topic: "AI"
summary: "Alibaba Cloud engineers explain a new opt-in customization point for building PyTorch Linux wheels. A distributor can package selected libraries and use accelerator libraries supplied by its deployment image. This avoids maintaining a completely separate packaging process, but compatibility remains the distributor's responsibility. A successful package installation alone does not establish that inference will work."
evidence: "21 December 2026 first-party PyTorch engineering article by Alibaba Cloud's compiler team; documented downstream packaging mechanism, not a performance benchmark."
source:
  title: "Zhu, Wang and Li: Customizing PyTorch Linux Wheels for Managed Software Stacks"
  url: "https://pytorch.org/blog/customizing-pytorch-linux-wheels-for-managed-software-stacks/"
support:
  - title: "PyTorch upstream Linux wheel build documentation"
    url: "https://github.com/pytorch/pytorch/blob/main/.ci/wheel/README.md"
---

## The packaging problem

Accelerator runtimes can be managed as part of a cloud or container image instead of being bundled in every Python package. PyTorch 2.16 provides a downstream hook in its Linux wheel repair process so maintainers can choose which dependencies to include. For example, a build may carry an MPI library and use accelerator SDK libraries already present in the image. Official PyTorch wheel packaging is unchanged.

## What a release test should check

A wheel's platform tag declares compatibility. The customization tool checks the format of an overridden tag, not whether the compiled artifact actually meets the compatibility requirements. Package requirements and shared-library resolution must also match the target environment.

Try installing the wheel in a clean, supported deployment image and in a test image missing a required external library. Check installation, import and a real accelerator operation independently. A green build or successful installation is not an inference readiness check. This feature concerns downstream Linux builds, not macOS installations.
