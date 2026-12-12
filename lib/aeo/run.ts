import { checkCoverage } from "./coverage";
import { checkCrawlability } from "./crawl";
import { ENGINES, availableEngines } from "./engines";
import { findWrongFacts } from "./facts";
import { rankFixes } from "./fixes";
import { judgeQuestion } from "./judge";
import { rewriteForPersonas, writeQuestions } from "./questions";
import { collectLosingSources, inspectSources, outreachPlays } from "./sources";
import { questionStats } from "./stats";
import type { AeoInput, AeoReport, EngineAnswer, EngineId, JudgedAnswer, Question } from "./types";
import { pool } from "./util";

export interface RunOptions {
  engines?: EngineId[];
  runs?: number;
  questionCount?: number;
  /** Reuse last week's questions so runs stay comparable (step 14). */
  questions?: Question[];
  concurrency?: number;
  log?: (msg: string) => void;
}

/** The full 14-step audit. Steps 12 (devtool install test) is out of scope for ROAR's local-business clients. */
export async function runAudit(input: AeoInput, opts: RunOptions = {}): Promise<AeoReport> {
  const log = opts.log ?? (() => {});
  const engines = (opts.engines ?? availableEngines()).filter((e) => !!process.env[ENGINES[e].key]);
  if (!engines.length) throw new Error("No engine API keys set (OPENAI_API_KEY, ANTHROPIC_API_KEY, GEMINI_API_KEY, PERPLEXITY_API_KEY).");
  const runs = opts.runs ?? 3;

  log("Step 9: checking whether AI can read the site");
  const crawlP = checkCrawlability(input.brand.domain);

  let questions = opts.questions;
  if (!questions) {
    log("Step 1: writing buyer questions");
    const base = await writeQuestions(input, opts.questionCount ?? 40);
    log(`Step 2: rewriting the top questions for ${input.personas?.length ?? 3} buyer profiles`);
    questions = [...base, ...(await rewriteForPersonas(input, base))];
  }
  log(`Step 3: asking ${questions.length} questions on ${engines.join(", ")}, ${runs}x each`);

  const jobs = questions.flatMap((q) => engines.flatMap((engine) => Array.from({ length: runs }, (_, run) => ({ q, engine, run: run + 1 }))));
  let done = 0;
  const raw: EngineAnswer[] = await pool(jobs, opts.concurrency ?? 6, async ({ q, engine, run }) => {
    try {
      return await ENGINES[engine].ask(q, run);
    } catch (e) {
      return { engine, questionId: q.id, run, text: "", citations: [], searchQueries: [], error: (e as Error).message };
    } finally {
      if (++done % 25 === 0) log(`  ${done}/${jobs.length} answers`);
    }
  });

  log("Steps 4 and 5: grading mentions, citations, recommendations and the searches engines ran");
  const judged: JudgedAnswer[] = (
    await pool(questions, 4, (q) =>
      judgeQuestion(input, q, raw.filter((a) => a.questionId === q.id)),
    )
  ).flat();
  const stats = questionStats(input, questions, judged);

  log("Step 6: opening the pages AI cited for rivals");
  let sources = collectLosingSources(input, judged);
  sources = await inspectSources(input, sources);
  sources = await outreachPlays(input, sources).catch(() => sources);

  log("Step 7: checking existing pages against the questions we are losing");
  const coverage = await checkCoverage(input, questions, stats).catch((e) => (log(`  coverage skipped: ${(e as Error).message}`), []));

  log("Step 8: checking what AI gets wrong");
  const wrongFacts = await findWrongFacts(input, judged);

  const crawl = await crawlP;
  const ok = judged.filter((a) => !a.error);
  const rivalCounts = new Map<string, number>();
  for (const a of ok) for (const b of new Set(a.judgement.recommendedBrands)) if (b.toLowerCase() !== input.brand.name.toLowerCase()) rivalCounts.set(b, (rivalCounts.get(b) ?? 0) + 1);
  const personas = [...new Set(questions.filter((q) => q.persona).map((q) => q.persona!))];

  const partial: Omit<AeoReport, "fixes"> = {
    input,
    generatedAt: new Date().toISOString(),
    engines,
    runsPerEngine: runs,
    questions,
    answers: judged,
    stats,
    summary: {
      shareOfRecommendation: ok.length ? ok.filter((a) => a.judgement.recommended).length / ok.length : 0,
      mentionRate: ok.length ? ok.filter((a) => a.judgement.mentioned).length / ok.length : 0,
      citationRate: ok.length ? ok.filter((a) => a.judgement.cited).length / ok.length : 0,
      citedButNotRecommended: ok.filter((a) => a.judgement.cited && !a.judgement.recommended).length,
      rivalShare: [...rivalCounts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, n]) => ({ name, share: n / Math.max(1, ok.length) })),
      personaGaps: personas.map((p) => {
        const ids = new Set(questions.filter((q) => q.persona === p).map((q) => q.id));
        const rows = ok.filter((a) => ids.has(a.questionId));
        return { persona: p, recommendationRate: rows.length ? rows.filter((a) => a.judgement.recommended).length / rows.length : 0 };
      }),
    },
    crawl,
    sources,
    coverage,
    wrongFacts,
  };
  log("Step 10: ranking fixes");
  return { ...partial, fixes: rankFixes(partial) };
}
