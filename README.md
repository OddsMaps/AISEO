# AISEO marketing site

Conversion-focused marketing site for AISEO, an AI search visibility platform. Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Motion (Framer Motion), Lucide, React Hook Form-style validation with Zod.

## Status

| Phase | Scope | State |
|---|---|---|
| 1 | Design tokens, fonts, buttons (ripple), navbar + mega-menus, mobile nav, footer, dark mode | Done |
| 2 | Hero search bar with live favicon, mock scan theater, results card | Done |
| 3 | 8-step funnel, lead scoring, booking embed, `/apply`, `/booked`, `/api/lead`, `/api/scan` | Done |
| 4 | Remaining homepage sections | Next |
| 5 | Industry, feature, agency, free-audit, results, blog, legal pages | |
| 6 | SEO and AI-search pass (metadata, JSON-LD, sitemap, robots, llms.txt, guides, IndexNow) | |
| 7 | Polish, accessibility, performance, full README | |

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
```

## Where things live

- `lib/config.ts`: brand name, one-sentence definition, contact info, `MONTHLY_SPOTS_REMAINING`.
- `app/globals.css`: color, shadow, radius and motion tokens (light + dark).
- `lib/scan/`: domain normalization, favicon resolver, mock scanner. Swap the mock in `app/api/scan/route.ts` for a real API.
- `lib/lead-scoring.ts`: lead score weights and the qualification rule (default: budget ≥ $2K and timeline ≤ 90 days).
- `lib/funnel-schema.ts`: funnel questions, options and validation copy.
- `lib/analytics.ts`: `track()` helper for GA4, PostHog and Meta Pixel.

## Before launch

All testimonials, logos, stats and the "500+ businesses" line are placeholders marked `TODO`. Replace them with real data.
