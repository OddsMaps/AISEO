import { Check, Minus, X } from "lucide-react";
import { comparisonRows } from "@/lib/content/home";
import { siteConfig } from "@/lib/config";
import { SectionHeader } from "./section-header";
import { Wordmark } from "@/components/layout/logo";

function Cell({ v }: { v: boolean | "partial" }) {
  if (v === true) return <span className="mx-auto grid size-7 place-items-center rounded-full bg-green/15 text-green-text"><Check className="size-4" strokeWidth={3} /><span className="sr-only">Yes</span></span>;
  if (v === "partial") return <span className="mx-auto grid size-7 place-items-center rounded-full bg-yellow/20 text-ink"><Minus className="size-4" strokeWidth={3} /><span className="sr-only">Partly</span></span>;
  return <span className="mx-auto grid size-7 place-items-center rounded-full bg-surface text-muted"><X className="size-4" strokeWidth={3} /><span className="sr-only">No</span></span>;
}

export function ComparisonSection() {
  return (
    <section className="section" aria-labelledby="compare-title">
      <div className="container-site max-w-4xl">
        <SectionHeader id="compare-title" eyebrow="Why ROAR" title={<><Wordmark className="-mb-[0.02em] mr-[0.06em]" /> vs a <span className="text-gradient">typical SEO agency</span></>} subtitle="Traditional SEO still matters. But it wasn't built for a world where AI picks the winners." />
        <div className="overflow-x-auto rounded-[20px] border border-border bg-card shadow-e2" data-reveal>
          <table className="w-full min-w-[520px] text-[15px]">
            <caption className="sr-only">Comparison of {siteConfig.name} and a traditional SEO agency</caption>
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="px-5 py-4 text-left text-sm font-medium text-muted">Capability</th>
                <th scope="col" className="w-36 bg-primary-soft px-5 py-4 text-center"><Wordmark height="18px" className="mx-auto align-middle" /></th>
                <th scope="col" className="w-36 px-5 py-4 text-center text-sm font-medium text-muted">Traditional SEO agency</th>
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((r) => (
                <tr key={r.label} className="border-b border-border last:border-0">
                  <th scope="row" className="px-5 py-4 text-left font-medium text-ink">{r.label}</th>
                  <td className="bg-primary-soft/50 px-5 py-4 text-center"><Cell v={r.us} /></td>
                  <td className="px-5 py-4 text-center"><Cell v={r.them} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
