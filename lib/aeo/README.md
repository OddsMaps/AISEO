# ROAR AEO engine

A full AI search visibility audit for one client, built on the 14-step AEO
playbook and pushed further where the playbook stops at "look at it".

| Step | What it does | Where | What we do beyond the playbook |
|---|---|---|---|
| 1 | 30 to 50 buying questions in 5 buckets (best, vs, alternatives, use case, pricing), no keywords | `questions.ts` | Each question gets a purchase-intent score (1 to 5) that later weights every fix |
| 2 | Rewrites the top questions for specific buyers | `questions.ts` | Per-persona recommendation rate in the report ("which buyers AI sends to you") |
| 3 | Asks ChatGPT, Claude, Gemini, Perplexity, 3 runs each | `engines/`, `run.ts` | Live web search on every engine, same neutral buyer framing |
| 3 rule | Gaps must hold across runs and engines | `stats.ts` | Wilson confidence bounds decide winning / contested / losing, so one bad answer never moves a verdict |
| 4 | Mention, citation, recommendation tracked separately | `judge.ts` | Mention and citation are deterministic; only "recommended" is judged. Counts "cited but recommended a rival" |
| 5 | Logs the searches each engine runs before answering | `engines/`, `judge.ts` | Flags rivals the engine injected into its own searches that the buyer never typed |
| 6 | Opens pages AI cited for winning rivals | `sources.ts` | Checks who is actually listed on each page and writes a specific outreach play |
| 7 | Checks existing pages before writing new ones | `coverage.ts` | Sitemap + titles + last-updated year, verdict per question: answered, partial, stale, missing |
| 8 | What AI gets wrong | `facts.ts` | Claims checked against a client-signed fact sheet, with the likely source page |
| 9 | Can AI read the site | `crawl.ts` | Per-crawler robots.txt (RFC 9309), CDN/WAF test with AI user agents vs a browser, no-JS word count, noindex, schema, sitemap, llms.txt. Free, also at `POST /api/aeo/readiness` |
| 10 | Fixes ranked by buying questions affected | `fixes.ts` | Impact = sum of purchase intent; updates beat new pages; wrong facts weigh double; top 3 marked "ship now" |
| 11 | Publish what only you can say | `fixes.ts` | Raised automatically when pricing / use-case questions are being lost |
| 12 | Devtool install test | n/a | Not relevant for local-business clients |
| 13 | Measure what reaches you | `lib/ai-referral.ts`, funnel | GA4 `ai_referral` event, `aiSource` on every lead, "AI search" answer in "How did you hear about us?" |
| 14 | Same questions weekly, compare | `diff.ts`, `scripts/aeo.ts --prev` | Reuses last run's questions/engines/runs automatically; a change only counts when the intervals don't overlap |

## Run it

```bash
# Free: can AI read a site?
npx tsx scripts/aeo.ts crawl example.com

# Full audit (needs keys, see below)
npx tsx scripts/aeo.ts audit lib/aeo/example-input.json
# Next week, comparable rerun with a diff
npx tsx scripts/aeo.ts audit lib/aeo/example-input.json --prev lib/aeo/reports/example-input-2026-12-12.json
```

## Keys and cost

The crawl check is free. A full audit calls paid APIs. Engines run only when their key is set:

- `ANTHROPIC_API_KEY`: required (writes questions, grades answers) and enables the Claude engine
- `OPENAI_API_KEY`: ChatGPT (`AEO_OPENAI_MODEL`, default `gpt-6.3-astra`)
- `GEMINI_API_KEY`: Gemini (`AEO_GEMINI_MODEL`, default `gemini-3.8-flash`)
- `PERPLEXITY_API_KEY`: Perplexity (`AEO_PERPLEXITY_MODEL`, default `sonar`)
- Optional: `AEO_ANALYST_MODEL`, `AEO_CLAUDE_ENGINE_MODEL` (default `claude-opus-5-5`)

A default run is about 64 questions x 4 engines x 3 runs = ~770 searched answers plus ~70 grading calls. Start with `--runs 1 --engines claude` to size the bill.
