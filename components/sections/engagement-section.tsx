import { Check } from "lucide-react";
import { engagements } from "@/lib/content/home";
import { siteConfig } from "@/lib/config";
import { CTAButton } from "@/components/funnel/cta-button";
import { TiltCard } from "@/components/motion/tilt-card";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";

function OnboardingBadge() {
  if (siteConfig.MONTHLY_SPOTS_REMAINING == null) return null;
  // Real scarcity only: MONTHLY_SPOTS_REMAINING is set by hand in lib/config.ts.
  return (
    <p className="mx-auto mb-10 flex w-fit items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm text-text shadow-e1">
      <span className="pulse-dot size-2 rounded-full bg-green" aria-hidden />
      Onboarding {siteConfig.MONTHLY_SPOTS_REMAINING} new clients this month
    </p>
  );
}

export function EngagementSection() {
  return (
    <section className="section bg-surface" aria-labelledby="plans-title">
      <div className="container-site">
        <SectionHeader id="plans-title" eyebrow="Built around your business" title={<>Every plan is <span className="text-gradient">custom-built</span></>} subtitle="Every plan is custom-built after your free AI visibility review. No cookie-cutter packages." />
        <OnboardingBadge />
        <ul className="grid gap-5 md:grid-cols-3">
          {engagements.map((e, i) => (
            <li key={e.title} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
              <TiltCard className={cn("flex h-full flex-col rounded-[20px] border bg-card p-6 shadow-e1", e.featured ? "gradient-border border-transparent shadow-e2" : "border-border")}>
                {e.featured && <span className="absolute -top-3 left-6 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-on-primary">Most popular</span>}
                <h3 className="font-display text-2xl font-semibold text-ink">{e.title}</h3>
                <p className="mt-2 text-text">{e.body}</p>
                <p className="mt-6 text-sm font-semibold text-ink">What&apos;s included</p>
                <ul className="mt-3 space-y-2.5">
                  {e.items.map((it) => (
                    <li key={it} className="flex items-start gap-2.5 text-[15px] text-text">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-green/15 text-green-text"><Check className="size-3" strokeWidth={3} /></span>
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto pt-8">
                  <CTAButton source={`plans-${e.title.toLowerCase().replace(/\W+/g, "-")}`} variant={e.featured ? "glow" : "secondary"} size="md" className="w-full">
                    Apply for a strategy call
                  </CTAButton>
                </div>
              </TiltCard>
            </li>
          ))}
        </ul>
        <ol className="mx-auto mt-12 flex max-w-3xl flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm font-medium text-text" aria-label="How we get started">
          {["Apply", "Free review", "Strategy call", "Launch in 14 days"].map((s, i, a) => (
            <li key={s} className="flex items-center gap-3">
              <span className="flex items-center gap-2"><span className="grid size-6 place-items-center rounded-full bg-primary text-xs text-on-primary tabular">{i + 1}</span>{s}</span>
              {i < a.length - 1 && <span aria-hidden className="h-px w-8 bg-border" />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
