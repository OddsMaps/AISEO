import type { WeekDiff } from "./diff";
import { ENGINES } from "./engines";
import type { AeoReport } from "./types";

const pct = (n: number) => `${Math.round(n * 100)}%`;

/** A client-readable Markdown report. No em dashes (house style). */
export function toMarkdown(r: AeoReport, diff?: WeekDiff): string {
  const q = (id: string) => r.questions.find((x) => x.id === id)?.text ?? id;
  const L: string[] = [];
  L.push(`# AI search visibility: ${r.input.brand.name}`, "");
  L.push(`${r.questions.length} buyer questions, ${r.engines.map((e) => ENGINES[e].label).join(", ")}, ${r.runsPerEngine} runs each. Generated ${r.generatedAt.slice(0, 10)}.`, "");
  L.push("## Headline", "");
  L.push(`- Recommended in ${pct(r.summary.shareOfRecommendation)} of answers`);
  L.push(`- Mentioned in ${pct(r.summary.mentionRate)}, cited as a source in ${pct(r.summary.citationRate)}`);
  if (r.summary.citedButNotRecommended) L.push(`- ${r.summary.citedButNotRecommended} answers used your site as a source and still recommended someone else`);
  if (r.summary.rivalShare.length) L.push(`- Most recommended instead: ${r.summary.rivalShare.slice(0, 4).map((x) => `${x.name} (${pct(x.share)})`).join(", ")}`);
  L.push("");

  if (diff) {
    L.push("## Since last run", "");
    if (!diff.comparable) L.push(diff.reason ?? "Not comparable.");
    else {
      L.push(`Share of recommendation ${pct(diff.shareOfRecommendation.from)} to ${pct(diff.shareOfRecommendation.to)}. ${diff.noise} questions moved within noise.`);
      for (const g of diff.gained) L.push(`- Won: ${g.question} (${pct(g.from)} to ${pct(g.to)})`);
      for (const g of diff.lost) L.push(`- Lost: ${g.question} (${pct(g.from)} to ${pct(g.to)})`);
    }
    L.push("");
  }

  L.push("## Top fixes (ship these 3 first)", "");
  r.fixes.slice(0, 10).forEach((f, i) => {
    L.push(`${i + 1}. **${f.title}**${i < 3 ? " (ship now)" : ""}`);
    L.push(`   Affects ${f.questionIds.length} question${f.questionIds.length === 1 ? "" : "s"}. Change: ${f.target}`);
    for (const e of f.evidence.slice(0, 3)) L.push(`   - ${e}`);
  });
  L.push("");

  const failing = r.crawl.filter((c) => !c.ok);
  L.push("## Can AI read the site?", "");
  L.push(failing.length ? failing.map((c) => `- [${c.severity}] ${c.label}: ${c.detail}`).join("\n") : "- Yes. Every check passed.");
  L.push("");

  L.push("## Questions", "", "| Question | Status | Recommended | Mentioned | Cited | Top rival |", "|---|---|---|---|---|---|");
  for (const s of [...r.stats].sort((a, b) => a.recommendationRate - b.recommendationRate)) {
    L.push(`| ${q(s.questionId).replace(/\|/g, "/")} | ${s.status} | ${pct(s.recommendationRate)} | ${pct(s.mentionRate)} | ${pct(s.citationRate)} | ${s.topRivals[0]?.name ?? ""} |`);
  }
  L.push("");

  if (r.summary.personaGaps.length) {
    L.push("## Which buyers AI sends to you", "");
    for (const p of r.summary.personaGaps) L.push(`- ${p.persona}: recommended ${pct(p.recommendationRate)}`);
    L.push("");
  }

  const injected = new Map<string, number>();
  for (const a of r.answers) for (const c of a.competitorsInjected) injected.set(c, (injected.get(c) ?? 0) + 1);
  if (injected.size) {
    L.push("## Rivals AI adds to its own searches", "");
    L.push("The engines rewrote buyer questions into searches that named these rivals and not you:");
    for (const [name, n] of [...injected.entries()].sort((a, b) => b[1] - a[1])) L.push(`- ${name}: ${n} searches`);
    L.push("");
  }

  if (r.sources.length) {
    L.push("## Outreach list (pages AI cites when it picks a rival)", "");
    for (const s of r.sources.slice(0, 15)) {
      L.push(`- ${s.url} (${s.kind}, cited for ${s.questions.length} question${s.questions.length === 1 ? "" : "s"}). You listed: ${s.brandListed === null ? "unknown" : s.brandListed ? "yes" : "no"}.${s.howToGetAdded ? ` ${s.howToGetAdded}` : ""}`);
    }
    L.push("");
  }

  if (r.wrongFacts.length) {
    L.push("## What AI gets wrong about you", "");
    for (const w of r.wrongFacts) L.push(`- "${w.claim}" (truth: ${w.truth}). Seen in ${w.engines.join(", ")}. Likely from: ${w.likelySources[0] ?? "unknown"}`);
    L.push("");
  }
  return L.join("\n");
}
