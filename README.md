# Nimit Sharma · personal site

Resume, projects and tech blog, built with [Astro](https://astro.build).

## Run it locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs the static site to dist/
```

## Where things live
| What | File |
|---|---|
| Name, email, links, ad settings | `src/config.ts` |
| Resume, projects, skills, stats | `src/data.ts` |
| Blog posts | `src/content/blog/*.md` |
| Project pages (`/projects/<slug>/`) | built from `projects` in `src/data.ts` |
| Share image for links (1200×630) | `public/og.png` |
| Colours and layout | `src/styles/global.css` |

## Write a new post
Create `src/content/blog/my-post.md`:
```md
---
title: "My post title"
description: "One or two sentences shown in lists and search results."
date: 2026-12-20
kind: Industry trends   # or "Project notes": the section it shows under on /blog/
project: quantumops     # optional: a project slug from src/data.ts, links post and project page
updated: 2026-12-28     # optional: set when you revise a post (tells Google it changed)
tags: [AWS, DevOps]
draft: false   # true hides it from the site
---
Write in Markdown here.
```
Push to `main` and the site rebuilds itself.

## Deploy (free, GitHub Pages)
1. This repo is `nimit708.github.io`, so it is served at https://nimit708.github.io/.
2. In the repo: Settings → Pages → Source: **GitHub Actions**.
3. Each push to `main` deploys via `.github/workflows/deploy.yml`.
4. For a custom domain, add it under Settings → Pages, add `public/CNAME` with the domain, and set `site` in `astro.config.mjs` and the URL in `public/robots.txt`.

## Turn on ads (Google AdSense)
1. Get a custom domain and publish ~15–30 good, original posts first.
2. Apply at adsense.google.com. When approved you get a publisher ID like `ca-pub-123...`.
3. Put it in `ADS.adsenseClient` in `src/config.ts`, and the ad unit IDs in `ADS.slots`.
4. Create `public/ads.txt` with the line AdSense gives you
   (`google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`).
5. Set up the consent message for UK/EEA visitors in AdSense → Privacy & messaging.
