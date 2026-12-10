import type { Metadata } from "next";
import { CheckCircle2, Star, UserRound } from "lucide-react";
import { Aurora } from "@/components/motion/aurora";
import { Spotlight } from "@/components/motion/spotlight";
import { HeroScanner } from "@/components/hero/hero-scanner";
import { FloatingCards } from "@/components/hero/floating-cards";
import { FAQList } from "@/components/sections/faq-section";
import { CTAButton } from "@/components/funnel/cta-button";
import { JsonLd } from "@/components/seo/json-ld";
import { homeFaqs } from "@/lib/content/faqs";
import { testimonials } from "@/lib/content/home";
import { siteConfig } from "@/lib/config";
import { faqPage, graph } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

// Paid-ads landing page: no nav links, one goal.
export const metadata: Metadata = pageMetadata({
  title: "Free AI Visibility Audit: Does ChatGPT Recommend You?",
  description: "Find out in 30 seconds whether ChatGPT, Gemini and Google AI recommend your business. Free audit, no obligation, no credit card.",
  path: "/free-audit",
  noindex: true, // ad landing page: avoid duplicating the indexable free checker page
});

const PROOF = ["Checks the signals Google and AI rely on", "Shows your real nearby competitors", "Get a custom plan on a free strategy call"];

export default function FreeAuditPage() {
  const t = testimonials[0];
  const faqs = homeFaqs.filter((f) => /different|long|cost|call/i.test(f.q));
  return (
    <>
      <JsonLd data={graph(faqPage(faqs))} />
      <section className="relative isolate -mt-24 flex min-h-[92svh] items-center overflow-hidden pb-16 pt-32">
        <Aurora />
        <div aria-hidden className="hero-beam" />
        <div aria-hidden className="dot-grid absolute inset-0 -z-10" />
        <Spotlight />
        <FloatingCards />
        <div className="container-site flex flex-col items-center text-center">
          <p className="intro-pop eyebrow mb-4">Free AI visibility audit</p>
          <h1 className="intro h1 max-w-4xl" style={{ "--d": 100 } as React.CSSProperties}>Does ChatGPT recommend <span className="text-gradient">your business?</span></h1>
          <p className="intro prose-width mt-6 text-lg text-text sm:text-xl" style={{ "--d": 300 } as React.CSSProperties}>Enter your website. In 30 seconds you&apos;ll see whether Google and AI can clearly find you, and which competitors nearby are the biggest threat.</p>
          <div className="intro-pop mt-10 flex w-full justify-center" style={{ "--d": 500 } as React.CSSProperties}><HeroScanner source="free-audit" /></div>
          <ul className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-text">
            {PROOF.map((p) => <li key={p} className="flex items-center gap-2"><CheckCircle2 className="size-4 text-green-text" />{p}</li>)}
          </ul>
        </div>
      </section>
      <section className="section">
        <div className="container-site grid max-w-5xl gap-10 lg:grid-cols-2">
          <figure className="rounded-[24px] border border-border bg-card p-8 shadow-e2" data-reveal>
            <div className="flex text-green">{Array.from({ length: 5 }, (_, k) => <Star key={k} className="size-4 fill-current" aria-hidden />)}</div>
            <blockquote className="mt-3 font-display text-2xl text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 text-sm"><span className="grid size-10 place-items-center rounded-full bg-primary-soft text-primary"><UserRound className="size-5" /></span><span><span className="block font-semibold text-ink">{t.name}</span><span className="text-muted">{t.role}, {t.business}</span></span></figcaption>
          </figure>
          <div data-reveal>
            <h2 className="h3 mb-4">Questions</h2>
            <FAQList faqs={faqs} />
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center gap-2">
          <CTAButton source="free-audit-bottom" magnetic />
          <p className="text-xs text-muted">{siteConfig.trustLine}</p>
        </div>
      </section>
    </>
  );
}
