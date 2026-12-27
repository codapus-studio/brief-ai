---
title: "Dropbox separates MCP file transfers from the model context"
date: "2026-12-27"
importance: "B"
editorialType: "Engineering"
topic: "AI"
summary: "Dropbox engineers explain how Claude saves a generated document directly to a Dropbox folder without feeding the entire file through the language model. The integration checks the destination first, transfers the bytes separately and finalizes the save after verification. Dropbox reports a launch limit of around 157 MB per file and has proposed resumable transfers to handle larger uploads. The underlying MCP extension and the resumable-upload proposal are still experimental, not universally supported protocol features."
evidence: "23 December 2026 original Dropbox engineering write-up; launched integration with an experimental MCP extension and proposed append-upload change."
source:
  title: "Mike Eastes and Rahul Monga: Shaping how AI tools save files: Building the MCP upload standard with Claude"
  url: "https://dropbox.tech/machine-learning/enabling-direct-saves-from-claude-to-dropbox-with-mcp"
support:
  - title: "MCP File Uploads Working Group charter"
    url: "https://modelcontextprotocol.io/community/working-groups/file-uploads"
  - title: "MCP extension status"
    url: "https://modelcontextprotocol.io/extensions/overview"
---

## The tool call and the file are different things

The model chooses the file and destination, but the application transfers the data. The Dropbox server validates the destination, file metadata and permissions before returning a temporary upload URL. Once the transfer completes, a second tool call finalizes the file after the server checks it against the earlier description. The file is not visible in its destination merely because the upload finished.

## What happens if an upload is interrupted?

The initial implementation uses a single request for the out-of-band transfer, which limits the size Dropbox can reliably support. Dropbox proposed appendable uploads that let the client check how many bytes the server already received and continue from that point. The working group plans to consider the proposal in January.

## Engineering reading

Separate intent, byte transfer and final commit when designing an agent tool that writes artifacts. In a disposable test, interrupt an upload halfway, then simulate losing the response after finalization. Can the client verify which file exists instead of starting another save? Use a stable operation identifier and check the intended destination again before committing. These are design questions for a reliable integration, not guarantees made by the current MCP draft.
