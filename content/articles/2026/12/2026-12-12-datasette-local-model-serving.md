---
title: "Datasette adds an alpha plugin for local model serving"
date: "2026-12-12"
importance: C
editorialType: Engineering
topic: AI
summary: "Simon Willison’s Datasette plugin manages a local llama.cpp server and lets you choose which installed models the Datasette Agent can use. It shows a useful serving pattern: the app can be up while the model server is down, and a model can be installed without being available to the agent. This is an alpha demo, not a production performance test."
seoDescription: "A Datasette alpha plugin manages a local llama.cpp process and exposes selected models to its agent. See the app and serving split."
evidence: "First-hand release walkthrough, 9 December; plugin version 0.1a0."
source:
  title: "Release: datasette-llama-server 0.1a0"
  url: "https://simonwillison.net/2026/Dec/9/datasette-llama-server/"
support:
  - title: "Plugin release and source"
    url: "https://github.com/datasette/datasette-llama-server/releases/tag/0.1a0"
---

The plugin wraps the separate serving process with a UI for managing models. This makes the boundary between the application and its model endpoint visible: an installed model can be unavailable to the agent, and the server can be down even while the application still loads.

## Try it locally

Use a small supported model and a throwaway SQLite database. Distinguish “model installed,” “model running” and “model available to this agent.” Those are different states and worth showing separately when you design a serving UI.
