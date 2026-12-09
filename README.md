# ROAR marketing site

Conversion-focused marketing site for ROAR, an AI search visibility platform for dealerships, medspas, dental and local businesses. Every CTA opens one funnel that ends in a booked strategy call. There are no prices anywhere on the site, by design.

**Stack:** Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript, Tailwind CSS 4, Motion (Framer Motion), Lucide, Radix Dialog, Zod. Charts are hand-built SVG (Recharts was dropped to keep the JS bundle small).

## Run it

```bash
npm install
cp .env.example .env.local   # fill in what you have
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

Deploy to Vercel: import the repo, add the env vars below, deploy. Nothing else is needed.

## Environment variables

| Variable | Required | What it does |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical origin, no trailing slash. Used for canonicals, sitemap, OG, JSON-LD, llms.txt and the www/non-www redirect. |
| `NEXT_PUBLIC_BOOKING_URL` | Yes for launch | Cal.com or Calendly page embedded at the last funnel step. Empty shows a demo calendar. |
| `CRM_WEBHOOK_URL` | Yes for launch | `/api/lead` POSTs every partial and full lead here as JSON (3s timeout). |
| `INDEXNOW_KEY` | Recommended | Enables `/api/indexnow` and serves `/<key>.txt`. Set before building. |

Analytics: `lib/analytics.ts` `track()` sends every funnel event to `window.gtag`, `window.posthog` and `window.fbq` if they exist. Add the GA4, PostHog or Meta Pixel snippet in `app/layout.tsx` (and add their domains to the CSP in `next.config.ts` if they differ from the ones already allowed).

## Where things live

| Want to change | File |
|---|---|
| Brand name, one-sentence definition, contact info, social profiles, CTA wording, trust line | `lib/config.ts` |
| Honest urgency ("6 onboarding spots left this month"). Set to `null` to hide it. | `MONTHLY_SPOTS_REMAINING` in `lib/config.ts` |
| Colors, shadows, radii, motion curves (light and dark) | `app/globals.css` (`:root` and `.dark`) |
| Homepage copy, stats, testimonials, logos | `lib/content/home.ts`, `lib/content/faqs.ts` |
| Features, industries, case studies, blog, guides, glossary, comparisons, authors | `lib/content/*.ts` |
| Funnel questions, options, validation copy | `lib/funnel-schema.ts` |
| Lead scoring and qualification | `lib/lead-scoring.ts` |
| Every indexable URL (feeds sitemap and llms.txt) | `lib/routes.ts` |
| JSON-LD builders | `lib/schema.ts` |
| Security headers, CSP, redirects, rewrites | `next.config.ts` |

### Swap the mock scanner for a real one

The hero scanner, `/free-ai-visibility-checker` and `/report/[domain]` all go through one interface (`Scanner` in `lib/scan/types.ts`). The mock (`lib/scan/mock.ts`) is deterministic per domain, so the same site always gets the same score. To go live, implement `Scanner.scan(domain)` against your real service and swap it in `app/api/scan/route.ts`. The `/report/[domain]` page and its OG image call `mockScan` directly; point those at the same service.

### Qualification rules

`isQualified()` in `lib/lead-scoring.ts`: a lead is qualified when the monthly budget is $2K or more and the timeline is 90 days or less. Qualified leads see the calendar; others see a "we'll be in touch" path and are still sent to the CRM with their score. Change the thresholds and weights there.

### Add an industry

Add an object to `lib/content/industries.ts` (slug, name, h1, answer, pains, prompts, chat script, results, testimonial, FAQs, `guideSlug`). The page, nav entry, sitemap, llms.txt, JSON-LD and OG image are generated from it automatically. The same pattern works for features, guides, glossary terms, comparisons and blog posts.

## SEO and AI-search setup

All marketing content is server-rendered HTML (AI crawlers don't run JavaScript). Animations only hide content once JS has loaded, so crawlers and no-JS users always get the full page.

- Per-page metadata, canonical, Open Graph and Twitter cards via `lib/seo.ts`. Branded OG images are generated for every page type, including a per-domain score image for `/report/[domain]`.
- JSON-LD: Organization, WebSite, Service, FAQPage, BreadcrumbList, SoftwareApplication, Article, HowTo, DefinedTerm, Person.
- `/sitemap.xml`, `/robots.txt` (explicitly allows GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Google-Extended, Applebot-Extended, Amazonbot, DuckAssistBot, meta-externalagent and the usual search bots; blocks `/api/`, `/apply`, `/booked`, `/login`, `/signup`, `/report/`).
- `/llms.txt` and `/llms-full.txt`, generated from the content files.
- Markdown copies of every post and guide at `/blog/<slug>.md` and `/guides/<slug>.md` (noindexed).
- `/blog/rss.xml`.
- Pillar page `/ai-search-visibility`, 8 cluster guides, glossary, comparison pages, free checker tool.
- IndexNow: after publishing, `curl -X POST https://yoursite.com/api/indexnow -H "x-indexnow-secret: $INDEXNOW_KEY" -H "content-type: application/json" -d '{"urls":["/blog/new-post"]}'` (or `{"all":true}`). Bing's index feeds ChatGPT search and Copilot.
- One host, no trailing slash: the non-canonical www/non-www host and trailing-slash URLs redirect permanently (308).
- Headers: HSTS, CSP, X-Content-Type-Options, Referrer-Policy, X-Frame-Options, Permissions-Policy.

**Do not block AI bots at the firewall.** Cloudflare's "Block AI bots" / "AI Scrapers and Crawlers" toggle and Vercel's bot protection can silently block GPTBot, ClaudeBot and PerplexityBot even though robots.txt allows them. Turn those off, or allowlist the bots above.

## Placeholders to replace before launch

Search the code for `TODO` (about 36 markers). The main ones:

- [ ] `lib/config.ts`: legal entity, email, phone, address, social profiles (`sameAs`).
- [ ] Hero stats, "500+ businesses" line, trust-strip logos, testimonials, results numbers (`lib/content/home.ts`, `components/sections/hero.tsx`).
- [ ] All 3 case studies are illustrative (`lib/content/case-studies.ts`). Replace with approved real stories.
- [ ] Feature and industry stats and testimonials (`lib/content/features.ts`, `lib/content/industries.ts`).
- [ ] Authors: real names, photos, credentials, LinkedIn (`lib/content/authors.ts`).
- [ ] About page founding story and team photo; press block stays hidden until filled.
- [ ] `/booked`: rep photo and name, 60–90s welcome video.
- [ ] Sources and links for every statistic on "The shift" section and blog posts.
- [ ] Expand guides to 1,500+ words and the pillar to 3,000+ words with real research.
- [ ] Privacy, Terms and SMS Terms: placeholder text, have an attorney replace it.
- [ ] Login/signup pages: wire to your auth provider. Newsletter form: wire to your email platform.
- [ ] Real scanner (see above), booking URL and CRM webhook.

## Off-site launch checklist

The site is half the job. AI engines recommend businesses that the rest of the web agrees on.

1. **Google Search Console and Bing Webmaster Tools:** verify the domain, submit `/sitemap.xml` to both. Bing matters because ChatGPT search and Copilot use its index.
2. **IndexNow:** set `INDEXNOW_KEY`, then ping `/api/indexnow` with `{"all":true}` once at launch and after every new post.
3. **Google Business Profile:** claim, complete every field, matching name, address and phone exactly as in `lib/config.ts`.
4. **Entity consistency:** the same name, one-line description and logo on LinkedIn, Crunchbase, G2, Capterra, X, YouTube and industry directories. Add each profile URL to `sameAs` in `lib/config.ts`.
5. **Reviews:** get real reviews on G2, Capterra, Google and Trustpilot. AI engines weigh third-party reviews heavily.
6. **Mentions:** pitch guest posts, podcasts and industry publications (automotive, aesthetics, dental). Unlinked brand mentions count for AI search.
7. **Reddit and Quora:** genuine, helpful answers in relevant threads. Both are heavily cited by ChatGPT and Perplexity.
8. **Wikidata:** create an entry for the company once there is independent coverage to cite.
9. **Firewall:** confirm Cloudflare/Vercel are not blocking AI crawlers (see above). Test with `curl -A "GPTBot" https://yoursite.com/`.
10. **Track it:** run your own product on your own brand monthly. Ask ChatGPT, Gemini and Perplexity "best AI visibility platform for dealerships" and record the answers.
11. **Refresh:** update the "Last updated" content quarterly. Freshness is a ranking signal for AI answers.

## Quality checks done

- Build: 96 static pages, TypeScript and ESLint clean.
- 21 key pages checked at 390px (light) and 1440px (dark): no horizontal overflow, one `h1` per page, all images have alt text, all buttons and links have accessible names, no console errors.
- Mobile with 4x CPU throttling: LCP under 1s on homepage, industry and feature pages, CLS 0.
- `prefers-reduced-motion` disables all intro, float, marquee and reveal animations.
- Full funnel tested end to end (scan, 8 steps, booking, `/booked`).

## Brand assets

- `public/brand/roar-wordmark.svg`: header wordmark (transparent, #F55200). Use `<Logo />`.
- `public/brand/roar-mark.svg`: brand stamp (the R with the roaring cat). Use `<BrandStamp />`. Also the favicon (`app/icon.svg`), Apple icon and the watermark on share images.
- `lib/brand-assets.ts`: the same SVGs as data URIs for generated images. Regenerate it if the SVGs change.
