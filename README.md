# Muaz Poh's Lifewave — Brand Partner Marketing Site

Personal LifeWave Brand Partner journal built with Next.js. Editorial (mindbodygreen-inspired) layout for recruiting, teaching, and SEO lead generation. Shop and Join CTAs link out to your official LifeWave referral URLs.

## Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Update `.env.local`:

- `NEXT_PUBLIC_LIFEWAVE_SHOP_URL` — your shop referral link
- `NEXT_PUBLIC_LIFEWAVE_JOIN_URL` — your enroll / join referral link
- `NEXT_PUBLIC_SITE_URL` — production site URL (for sitemap, OG, RSS)

## Brand Ambassador journey stats

Edit monthly income, joins, patches sold, and keyword leads in:

`src/lib/journey.ts`

Homepage shows the latest month; full history is at `/my-journey`.

## Content

Add MDX posts under `content/posts/<category>/your-slug.mdx`.

Categories: `weekly-tasks`, `success-stories`, `commission-reports`, `marketing-plan`, `succession-plan`, `industry-insights`.

Frontmatter example:

```yaml
---
title: "Your title"
description: "Meta description"
date: 2026-11-28
category: weekly-tasks
author: Muaz Poh
featured: false
image: https://images.unsplash.com/...
---
```

## Scripts

- `npm run dev` — local development
- `npm run build` — production build
- `npm run start` — serve production build
