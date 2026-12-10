import type { Source } from "@/lib/content/sources";
import Link from "next/link";
import { Lightbulb, UserRound } from "lucide-react";
import type { Section } from "@/lib/content/blog";
import type { Author } from "@/lib/content/authors";
import { slugify } from "@/lib/slug";
import { CTABand } from "./cta-band";

export function TLDR({ items }: { items: string[] }) {
  return (
    <aside className="my-8 rounded-[20px] border border-border bg-primary-soft/60 p-6" aria-labelledby="tldr">
      <h2 id="tldr" className="mb-3 flex items-center gap-2 font-sans text-base font-semibold text-ink"><Lightbulb className="size-5 text-primary" /> Key takeaways</h2>
      <ul className="list-disc space-y-1.5 pl-5 text-text marker:text-primary">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </aside>
  );
}

export function TableOfContents({ sections }: { sections: Section[] }) {
  return (
    <nav aria-label="Table of contents" className="rounded-[20px] border border-border bg-card p-5 shadow-e1">
      <p className="mb-3 text-sm font-semibold text-ink">On this page</p>
      <ol className="space-y-2 text-sm">
        {sections.map((s) => (
          <li key={s.h2}><a href={`#${slugify(s.h2)}`} className="link-underline text-muted hover:text-ink">{s.h2}</a></li>
        ))}
      </ol>
    </nav>
  );
}

/** Renders answer-first sections. Inserts a CTA card in the middle. */
export function ArticleBody({ sections, ctaSource }: { sections: Section[]; ctaSource: string }) {
  const mid = Math.max(1, Math.floor(sections.length / 2));
  return (
    <div className="article space-y-10 text-[1.0625rem] leading-relaxed text-text">
      {sections.map((s, i) => (
        <div key={s.h2}>
          {i === mid && <CTABand source={`${ctaSource}-mid`} />}
          <section aria-labelledby={slugify(s.h2)} className="scroll-mt-28">
            <h2 id={slugify(s.h2)} className="h3 mb-4 scroll-mt-28">{s.h2}</h2>
            {s.answer && <p className="mb-4 border-l-4 border-primary pl-4 text-lg text-ink">{s.answer}</p>}
            {s.paras?.map((p) => <p key={p} className="mb-4">{p}</p>)}
            {s.list && (s.ordered ? (
              <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">{s.list.map((l) => <li key={l}>{l}</li>)}</ol>
            ) : (
              <ul className="list-disc space-y-2 pl-6 marker:text-primary">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>
            ))}
            {s.table && (
              <div className="overflow-x-auto rounded-[16px] border border-border">
                <table className="w-full text-sm">
                  <thead className="bg-surface text-left"><tr>{s.table.head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold text-ink">{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r) => <tr key={r[0]} className="border-t border-border">{r.map((c, j) => j === 0 ? <th key={j} scope="row" className="px-4 py-3 text-left font-medium text-ink">{c}</th> : <td key={j} className="px-4 py-3">{c}</td>)}</tr>)}</tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      ))}
    </div>
  );
}

export function AuthorBox({ author }: { author: Author }) {
  return (
    <div className="mt-12 flex gap-4 rounded-[20px] border border-border bg-card p-6 shadow-e1">
      <span className="grid size-14 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"><UserRound className="size-7" /></span>
      <div>
        <p className="text-sm text-muted">Written by</p>
        <Link href={`/authors/${author.slug}`} className="font-display text-lg font-semibold text-ink hover:text-primary">{author.name}</Link>
        <p className="text-sm text-muted">{author.role}</p>
        <p className="mt-2 text-sm text-text">{author.bio}</p>
      </div>
    </div>
  );
}

export function sectionsToMarkdown(title: string, description: string, sections: Section[], tldr?: string[]) {
  const out = [`# ${title}`, "", `> ${description}`, ""];
  if (tldr?.length) out.push("## Key takeaways", "", ...tldr.map((t) => `- ${t}`), "");
  for (const s of sections) {
    out.push(`## ${s.h2}`, "");
    if (s.answer) out.push(s.answer, "");
    s.paras?.forEach((p) => out.push(p, ""));
    if (s.list) out.push(...s.list.map((l, i) => (s.ordered ? `${i + 1}. ${l}` : `- ${l}`)), "");
    if (s.table) out.push(`| ${s.table.head.join(" | ")} |`, `| ${s.table.head.map(() => "---").join(" | ")} |`, ...s.table.rows.map((r) => `| ${r.join(" | ")} |`), "");
  }
  return out.join("\n");
}

export function SourceList({ sources }: { sources?: Source[] }) {
  if (!sources?.length) return null;
  return (
    <section aria-labelledby="sources" className="mt-12 border-t border-border pt-8">
      <h2 id="sources" className="h3 mb-4">Sources and further reading</h2>
      <ol className="list-decimal space-y-2 pl-5 text-sm text-text">
        {sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} rel="noopener" target="_blank" className="link-underline font-medium text-ink hover:text-primary">{s.title}</a>
            <span className="text-muted">, {s.publisher}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
