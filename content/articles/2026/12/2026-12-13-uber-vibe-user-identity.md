---
title: "Uber’s internal app platform keeps data access tied to the caller"
date: "2026-12-13"
importance: B
editorialType: Engineering
topic: AI
summary: "Uber’s Vibe lets employees make internal apps with an agent without giving the apps credentials for company data. Calls go through Uber’s MCP gateway using the current user’s verified identity, and each service still decides what that user can access. Uber says people created more than 30,000 apps and used more than 7,500 weekly. That shows uptake, not whether the design improved security or productivity."
seoDescription: "Uber’s internal app platform keeps data access tied to the caller. AI Brief explains the engineering implications and limits."
evidence: "First-hand Uber engineering account, 10 December; adoption counts are company-reported."
source:
  title: "Uber Engineering · Vibe’s internal app platform"
  url: "https://www.uber.com/gb/en/blog/ai-vibe-coding/"
---

An internal app can be shared more widely than the resources its creator could access. Uber separates the two: apps and agents call internal services as the person using the app, not as the builder or through a shared app credential. It also distinguishes staging from published versions and offers a route to Git when an app needs more formal ownership.

## Engineering reading

Test the same generated app with an owner who can read a sensitive dataset, a viewer who cannot, and a request with no verified user. The app being available to all three should not make the dataset available to all three. Test scheduled tasks separately: confirm what identity those tasks use rather than assuming they inherit the interactive path.
