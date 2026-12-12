/**
 * Run a full ROAR AEO audit from the command line.
 *
 *   npx tsx scripts/aeo.ts audit clients/acme.json [--runs 3] [--engines chatgpt,claude] [--prev reports/acme-2026-12-05.json]
 *   npx tsx scripts/aeo.ts crawl example.com
 *
 * The input file is an AeoInput (see lib/aeo/types.ts). Writes JSON + Markdown
 * next to it under reports/. Reuses the previous run's questions when --prev is
 * given, so weekly runs stay comparable.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { checkCrawlability } from "../lib/aeo/crawl";
import { diffReports } from "../lib/aeo/diff";
import { toMarkdown } from "../lib/aeo/report";
import { runAudit } from "../lib/aeo/run";
import type { AeoInput, AeoReport, EngineId } from "../lib/aeo/types";

const [cmd, target, ...rest] = process.argv.slice(2);
const flag = (name: string) => {
  const i = rest.indexOf(`--${name}`);
  return i >= 0 ? rest[i + 1] : undefined;
};

async function main() {
  if (cmd === "crawl" && target) {
    for (const c of await checkCrawlability(target)) console.log(`${c.ok ? "PASS" : "FAIL"} [${c.severity}] ${c.label}: ${c.detail}`);
    return;
  }
  if (cmd !== "audit" || !target) {
    console.log("Usage: tsx scripts/aeo.ts audit <input.json> [--runs N] [--engines a,b] [--prev report.json]\n       tsx scripts/aeo.ts crawl <domain>");
    process.exit(1);
  }
  const input = JSON.parse(readFileSync(target, "utf8")) as AeoInput;
  const prev = flag("prev") ? (JSON.parse(readFileSync(flag("prev")!, "utf8")) as AeoReport) : undefined;
  const report = await runAudit(input, {
    runs: flag("runs") ? Number(flag("runs")) : prev?.runsPerEngine,
    engines: (flag("engines")?.split(",") as EngineId[] | undefined) ?? prev?.engines,
    questions: prev?.questions,
    log: (m) => console.error(m),
  });
  const dir = join(dirname(target), "reports");
  mkdirSync(dir, { recursive: true });
  const stem = join(dir, `${basename(target, ".json")}-${report.generatedAt.slice(0, 10)}`);
  writeFileSync(`${stem}.json`, JSON.stringify(report, null, 2));
  writeFileSync(`${stem}.md`, toMarkdown(report, prev ? diffReports(prev, report) : undefined));
  console.log(`Wrote ${stem}.json and ${stem}.md`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
