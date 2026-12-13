---
title: "Uber’s internal app platform keeps data access tied to the caller"
date: "2026-12-13"
importance: B
editorialType: Engineering
topic: AI
summary: "Uber’s Vibe lets employees build internal apps with an agent, but the apps do not get credentials to company data. Calls to internal services go through Uber’s MCP gateway with the current user’s verified identity, and the service still decides what that user may see. Uber reports more than 30,000 apps created and 7,500 used weekly. Those counts describe uptake, not the security or productivity impact of the design."
seoDescription: "Uber’s internal app platform keeps data access tied to the caller. AI Brief explains the engineering implications and limits."
evidence: "First-hand Uber engineering account, 10 December; adoption counts are company-reported."
source:
  title: "Uber Engineering · Vibe’s internal app platform"
  url: "https://www.uber.com/gb/en/blog/ai-vibe-coding/"
---

An internal app can be shared more widely than the resources its creator could access. Uber separates the two: apps and agents call internal services as the person using the app, not as the builder or through a shared app credential. It also distinguishes staging from published versions and offers a route to Git when an app needs more formal ownership.

## Engineering reading

Test the same generated app with an owner who can read a sensitive dataset, a viewer who cannot, and a request with no verified user. The app being available to all three should not make the dataset available to all three. Test scheduled tasks separately: confirm what identity those tasks use rather than assuming they inherit the interactive path.
