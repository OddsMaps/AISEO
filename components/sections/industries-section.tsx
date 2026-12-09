import Link from "next/link";
import { ArrowRight, Car, Smile, Sparkles } from "lucide-react";
import { industriesHome } from "@/lib/content/home";
import { TiltCard } from "@/components/motion/tilt-card";
import { SectionHeader } from "./section-header";

const ICONS = [Car, Sparkles, Smile];
const TINTS = ["from-[#248232]/15", "from-[#2ba84a]/15", "from-[#2ba84a]/15"];

export function IndustriesSection() {
  return (
    <section className="section bg-surface" aria-labelledby="industries-title">
      <div className="container-site">
        <SectionHeader id="industries-title" eyebrow="Industries" title={<>Built for businesses where <span className="text-gradient">trust wins the sale</span></>} subtitle="We specialize, so your strategy is built on the prompts your customers really ask." />
        <ul className="grid gap-5 md:grid-cols-3">
          {industriesHome.map((ind, i) => {
            const Icon = ICONS[i];
            return (
              <li key={ind.slug} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <TiltCard className="h-full overflow-hidden rounded-[20px] border border-border bg-card shadow-e1">
                  <Link href={`/industries/${ind.slug}`} className="relative flex h-full flex-col p-6">
                    <div aria-hidden className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${TINTS[i]} to-transparent`} />
                    <span className="relative grid size-12 place-items-center rounded-[14px] bg-card text-primary shadow-e1">
                      <Icon className="size-6" strokeWidth={1.75} />
                    </span>
                    <h3 className="relative mt-5 font-display text-2xl font-semibold text-ink">{ind.title}</h3>
                    <p className="relative mt-2 text-text">{ind.body}</p>
                    <ul className="relative mt-5 flex flex-wrap gap-2" aria-label={`Example AI prompts for ${ind.title}`}>
                      {ind.prompts.map((p) => (
                        <li key={p} className="rounded-full border border-border bg-surface px-3 py-1 text-xs text-text">&ldquo;{p}&rdquo;</li>
                      ))}
                    </ul>
                    <span className="relative mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-primary">
                      See how it works for {ind.title.toLowerCase()} <ArrowRight className="size-4 transition-transform group-hover/tilt:translate-x-1" />
                    </span>
                  </Link>
                </TiltCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
