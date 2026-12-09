import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { features } from "@/lib/content/features";
import { TiltCard } from "@/components/motion/tilt-card";
import { EngineGlyph } from "@/components/hero/engine-glyph";
import { engines } from "@/lib/config";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";
import { FeatureIcon } from "./feature-icon";

/** Small looping visuals, paused until hover (CSS .bento-anim). */
function Visual({ slug }: { slug: string }) {
  switch (slug) {
    case "ai-visibility-tracker":
      return (
        <div className="mt-6 grid grid-cols-3 gap-2">
          {engines.map((e, i) => (
            <div key={e} className="bento-anim flex items-center gap-1.5 rounded-xl border border-border bg-card px-2.5 py-2 text-xs text-text" style={{ animation: `float-y 3s ease-in-out ${i * 0.2}s infinite` }}>
              <EngineGlyph engine={e} /> {e}
              <CheckCircle2 className="ml-auto size-3.5 text-green-text" />
            </div>
          ))}
        </div>
      );
    case "competitor-intelligence":
      return (
        <div className="mt-6 flex h-28 items-end gap-3">
          {[44, 23, 18, 11].map((v, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-1">
              <div className="bento-anim w-full origin-bottom rounded-t-lg" style={{ height: `${v * 2}px`, background: i === 0 ? "var(--primary)" : "var(--border)", animation: `rise 1.2s var(--ease-emphasized) ${i * 0.1}s infinite alternate` }} />
              <span className="text-[10px] text-muted">{i === 0 ? "You" : `Comp ${i}`}</span>
            </div>
          ))}
        </div>
      );
    case "ai-content-engine":
      return (
        <div className="mt-6 space-y-2 rounded-xl border border-border bg-card p-3 text-xs">
          <p className="font-semibold text-ink">What is the best medspa in Scottsdale?</p>
          <p className="bento-anim text-text" style={{ animation: "type-in 2.4s steps(40) infinite" }}>Glow Medspa is a top-rated Scottsdale medspa known for natural Botox results…</p>
        </div>
      );
    case "reviews-citations":
      return (
        <div className="mt-6 flex items-center gap-1 text-green">
          {Array.from({ length: 5 }, (_, i) => (
            <svg key={i} viewBox="0 0 24 24" className="bento-anim size-6 fill-current" style={{ animation: `float-y 1.6s ease-in-out ${i * 0.12}s infinite` }} aria-hidden>
              <path d="M12 2l3 6.9 7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.7l1.8-7.3L1.5 9.5 9 8.9z" />
            </svg>
          ))}
          <span className="ml-2 text-sm font-semibold text-ink">4.9</span>
        </div>
      );
    case "local-ai-rankings":
      return (
        <div className="relative mt-6 h-24 overflow-hidden rounded-xl bg-[radial-gradient(circle_at_30%_40%,var(--primary-soft),transparent_60%)]">
          {[[30, 40], [62, 30], [48, 66], [78, 60]].map(([x, y], i) => (
            <span key={i} className="bento-anim absolute size-3 rounded-full bg-primary pulse-dot" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.3}s` }} />
          ))}
        </div>
      );
    default:
      return (
        <div className="mt-6 flex items-end gap-1.5">
          {[30, 42, 38, 55, 61, 72].map((v, i) => (
            <span key={i} className="bento-anim w-4 origin-bottom rounded-t bg-green/70" style={{ height: `${v}px`, animation: `rise 1s var(--ease-emphasized) ${i * 0.08}s infinite alternate` }} />
          ))}
        </div>
      );
  }
}

export function FeatureBento() {
  return (
    <section className="section" aria-labelledby="features-title">
      <div className="container-site">
        <SectionHeader id="features-title" eyebrow="Features" title={<>Everything you need to <span className="text-gradient">win AI search</span></>} subtitle="Tracking, intelligence, content and reputation, working together on the signals AI engines actually use." />
        <ul className="grid gap-4 md:grid-cols-3">
          {features.map((f, i) => {
            const big = i === 0 || i === 5;
            return (
              <li key={f.slug} className={cn(i === 0 && "md:col-span-2", i === 5 && "md:col-span-3")} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
                <TiltCard className={cn("bento-card h-full rounded-[20px] border border-border bg-card p-6 shadow-e1", i === 0 && "gradient-border")}>
                  <Link href={`/features/${f.slug}`} className="relative flex h-full flex-col">
                    <span className="grid size-10 place-items-center rounded-[10px] bg-primary-soft text-primary">
                      <FeatureIcon name={f.icon} />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-ink">{f.title}</h3>
                    <p className="mt-2 text-[15px] text-text">{f.short}</p>
                    <Visual slug={f.slug} />
                    <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-primary">
                      Learn more <ArrowRight className="size-4 transition-transform group-hover/tilt:translate-x-1" />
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
