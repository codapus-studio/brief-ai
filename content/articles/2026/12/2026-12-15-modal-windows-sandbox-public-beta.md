---
title: "Modal opens Windows Server sandboxes in public beta"
date: "2026-12-15"
importance: B
editorialType: News
topic: AI
summary: "Modal opened its Windows Sandboxes public beta on 14 December. The Windows Server 2025 microVMs use the same Sandbox API as its Linux offering, giving teams a hosted place to exercise Windows-specific PowerShell, .NET or desktop workloads. The shared API helps portability, but does not mean software that works locally will run unchanged. Check your installation, file access and isolation requirements before shifting a workflow."
seoDescription: "Modal opens Windows Server sandboxes in public beta. See the engineering implications and limits."
evidence: "Vendor release announcement, 14 December; public beta, not production qualification."
source:
  title: "Modal · Windows Sandboxes public beta"
  url: "https://modal.com/blog/windows-sandboxes-available-beta"
---

A cross-platform orchestration API does not make the worker images interchangeable. Keep the work description independent of the platform, but run tests for Windows-specific commands, installers and dependencies on the correct operating system.

## What to verify

Start with a clean environment and one repeatable build. Check that the job leaves no state for a subsequent run and that it can reach only the resources it needs. Keep beta availability separate from any production reliability commitment.
