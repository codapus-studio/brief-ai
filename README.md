# AI Brief

A static AI and quantum computing newspaper for platform and software engineers. Astro renders HTML at build time with plain CSS, no database, and no browser-side framework.

## Run locally

Requires Node.js 24+ and npm. Run `npm ci`, `npm test`, and `npm run dev`. For a production check, run `npm run build` then `npm run preview`.

## File an article

Keep one Markdown file per story in `content/articles/YYYY/MM/YYYY-MM-DD-slug.md`. The date is the newspaper edition date in Europe/Dublin; state the original publication or event date in the text, when relevant.

```markdown
---
title: "A specific, informative title"
date: "2026-12-04"
importance: A
editorialType: News
topic: AI
summary: "A self-contained overview: what changed, why it matters, and the key limit."
evidence: "Vendor announcement · Preview"
source:
  title: "Original release notes"
  url: https://example.com/original
support:
  - title: "Read this first: explanation and worked example"
    url: https://example.com/learn
---

Write the editorial summary or analysis here in your own words.
```

- **A:** Lead story. Include what changed, engineering implications, and a limitation or next test.
- **B:** Analysis. Add context and a concrete takeaway without overexplaining.
- **C:** Brief. Keep it short and link to the original.
- Keep the URL slug and date stable once published; rank can change in front matter without a rename or broken link. Lists sort by edition date descending, rank A–C, and title.
- The home page highlights a current featured post and lists recent articles. The searchable archive groups all posts by editorial date. Use optional published in front matter for the actual publication date of a backfilled post. Stable URLs, canonical metadata, sitemap.xml, rss.xml, and an experimental plain-text llms.txt index are generated at build time.
- Keep direct primary or original reporting sources. Reject scrapers, AI-generated roundups and near duplicates. Separate promotional claims from measured results; distinguish peer review, preprints, simulation, hardware demonstrations, previews and generally available releases. Include learning links for unfamiliar maths or physics.
- The first edition is a pilot. Never commit credentials or unpublished material to a public repo.

## Publish on GitHub Pages

1. Create a GitHub repository and push this directory to its `main` branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. In **Actions**, run **Editorial site** on `main` if the initial run ran before Pages was enabled. Verify the workflow's deployment URL.
4. Keep daily changes on a branch and open a PR if you want review before publication. PRs test and build without deployment; merging into `main` republishes.

The workflow reads the site's origin and base path from GitHub Pages so project links work under `/repository-name/` and do not assume the website lives at the domain root.

Choose `editorialType` independently of A/B/C importance: **News** for announcements or release coverage, **Engineering** for a practical implementation, case study or guide, and **Research** for a study or paper. The type is required and does not change the URL or publication order.

## Guides and search discovery

- Long-lived engineering guides live in `content/guides/` and are linked from the homepage. Use plain English, identify original sources, and distinguish worked examples and measurements.
- An optional `updated: "YYYY-MM-DD"` on an article or guide marks a material change to the reader-facing content. Leave it alone for small copy changes. Sitemap `lastmod` uses that date or the original publication date; it is not the build timestamp.
- Production pushes compare the generated sitemap with the previous live sitemap before deploying. After the deploy, the separate IndexNow job sends only new or materially updated article and guide URLs whose live rendered HTML exactly matches the new build. The ownership key file is public by design. Preview and manual deploys do not send submissions. HTTP 200/202 from IndexNow does not establish indexing. If a submission fails, inspect the job and rerun the notification job for the same deployment while those versions are still live, or submit the affected URLs through Bing Webmaster Tools.
