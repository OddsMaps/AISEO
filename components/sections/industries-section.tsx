import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { industriesHome } from "@/lib/content/home";
import { TiltCard } from "@/components/motion/tilt-card";
import { SectionHeader } from "./section-header";

const ART = ["/art/silk-dark-1.webp", "/art/silk-dark-2.webp"];
const ANY = ["Restaurants", "Law firms", "Home services", "SaaS", "Clinics", "Real estate", "Retail", "Agencies", "Fitness", "Hotels"];

/** Two worked examples (dealerships, medspas) plus the "any business" card. Dark silk art, no clipart. */
export function IndustriesSection() {
  const examples = industriesHome.slice(0, 2);
  return (
    <section className="section bg-surface" aria-labelledby="industries-title">
      <div className="container-site">
        <SectionHeader
          id="industries-title"
          eyebrow="Who it's for"
          title={<>Built for <span className="text-gradient">every business</span> customers ask AI about</>}
          subtitle="If people ask AI who to choose in your category, ROAR works for you. Two examples from industries we know well:"
        />
        <ul className="grid gap-5 lg:grid-cols-3">
          {examples.map((ind, i) => (
            <li key={ind.slug} data-reveal style={{ "--reveal-i": i } as React.CSSProperties}>
              <TiltCard className="group/ind forest h-full overflow-hidden rounded-[22px] shadow-e3">
                <Link href={`/industries/${ind.slug}`} className="relative flex h-full min-h-[440px] flex-col p-7">
                  <Image src={ART[i]} alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover opacity-80 transition-transform duration-[1200ms] ease-standard group-hover/ind:scale-110" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,18,18,0.15),rgba(20,18,18,0.55)_45%,rgba(20,18,18,0.95))]" />
                  <div className="relative flex items-center justify-between">
                    <span className="font-mono text-xs tracking-[0.2em] text-white/70">EXAMPLE 0{i + 1}</span>
                    <span className="grid size-10 place-items-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur transition-colors group-hover/ind:bg-white group-hover/ind:text-[#1a1a1a]">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </div>
                  <div className="relative mt-auto">
                    <h3 className="font-display text-3xl font-semibold tracking-tight text-white">{ind.title}</h3>
                    <p className="mt-2 max-w-sm text-white/80">{ind.body}</p>
                    <div className="mt-6 rounded-2xl border border-white/15 bg-black/35 p-4 backdrop-blur-md">
                      <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/55">What customers ask AI</p>
                      <ul className="mt-3 space-y-2" aria-label={`Example AI prompts for ${ind.title}`}>
                        {ind.prompts.map((p) => (
                          <li key={p} className="flex items-start gap-2 text-sm text-white/90">
                            <span aria-hidden className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#ff7a3d]" />
                            &ldquo;{p}&rdquo;
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Link>
              </TiltCard>
            </li>
          ))}
          <li data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties}>
            <TiltCard className="group/ind relative h-full overflow-hidden rounded-[22px] border border-border bg-card shadow-e2">
              <Link href="/industries" className="relative flex h-full min-h-[440px] flex-col p-7">
                <Image src="/art/silk-light-1.webp" alt="" fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover opacity-50 transition-transform duration-[1200ms] ease-standard group-hover/ind:scale-110" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.3),var(--card)_62%)]" />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.2em] text-muted">YOUR BUSINESS</span>
                  <span className="grid size-10 place-items-center rounded-full bg-primary text-on-primary shadow-e2 transition-transform group-hover/ind:rotate-45">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
                <div className="relative mt-auto">
                  <h3 className="font-display text-3xl font-semibold tracking-tight text-ink">Any business, any city</h3>
                  <p className="mt-2 max-w-sm text-text">The same playbook works wherever customers ask AI for a recommendation before they buy.</p>
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label="Other industries we work with">
                    {ANY.map((a) => (
                      <li key={a} className="rounded-full border border-border bg-bg/80 px-3 py-1.5 text-sm text-text backdrop-blur">{a}</li>
                    ))}
                  </ul>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    See every industry <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                </div>
              </Link>
            </TiltCard>
          </li>
        </ul>
      </div>
    </section>
  );
}
