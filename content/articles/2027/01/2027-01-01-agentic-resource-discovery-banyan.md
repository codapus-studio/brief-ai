---
title: "Agentic Resource Discovery reaches 1.0 with a public data catalog"
date: "2027-01-01"
importance: "B"
editorialType: "News"
topic: "AI"
summary: "Hugging Face announced Agentic Resource Discovery 1.0 and a hosted Banyan catalog describing more than 125,000 public data variables. Instead of returning copies of tables, the discovery service helps an agent find the right statistic and query its original publisher. In a vendor-reported test of 18 multi-step questions, discovery reduced average runtime from 130.8 to 45.9 seconds and inference cost from 4.30 to 2.15 cents. These are results on a small public-data evaluation, not guaranteed improvements for private data or other workloads."
evidence: "30 December 2026 announcement by Shaun Smith and Ramanathan V. Guha; protocol and hosted catalog, plus authors’ multi-model comparison (720 attempts per setup), not an independently established standard adoption or universal performance gain."
source:
  title: "Agentic Resource Discovery 1.0 and Banyan: Connecting Agents to the World’s Open Data"
  url: "https://huggingface.co/blog/agentic-resource-discovery"
support:
  - title: "ARD 1.0 specification"
    url: "https://agenticresourcediscovery.org/"
---

## Discover the data source, not a stored answer

ARD began as a way to discover agent tools and skills. Version 1.0 uses a catalog entry format and supports federating multiple registries. With the Open Knowledge Format, a record can describe a specific variable, its meaning, units and how to obtain it. The underlying data remains at the publisher.

Banyan indexes those descriptions. The agent can locate a particular official statistic and retrieve the source data at query time instead of navigating unfamiliar APIs repeatedly.

## What was measured

The authors report five repetitions per model on 18 questions, with 720 attempts per setup. Average uncached context and output tokens fell from 41.2k to 18.3k. The comparison includes discovery inference in its reported cost. The article does not establish that the same cost or correctness advantage transfers to general enterprise data.

## Why this matters

A platform team can separate metadata discovery from data access. For private datasets, both the catalog lookup and the subsequent query need independent authorization. A registry result is also not proof of freshness or correctness: verify the source, unit and time period before combining numbers.
