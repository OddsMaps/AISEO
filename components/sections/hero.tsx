import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Aurora } from "@/components/motion/aurora";
import { HeroScanner } from "@/components/hero/hero-scanner";
import { FloatingCards } from "@/components/hero/floating-cards";
import { Spotlight } from "@/components/motion/spotlight";

const d = (ms: number) => ({ "--d": ms }) as React.CSSProperties;
const LINE1 = "Is AI recommending your business,".split(" ");
import { engines } from "@/lib/config";

/** Server-rendered copy with the scanner as a client island. */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden pb-16 pt-32" aria-labelledby="hero-title">
      <Aurora />
      <div aria-hidden className="hero-beam" />
      <div aria-hidden className="hero-rays" />
      <div aria-hidden className="hero-horizon" />
      <div aria-hidden className="hero-rule hidden md:block" />
      <span aria-hidden className="hero-cross left-[6%] top-[22%] hidden md:block" />
      <span aria-hidden className="hero-cross right-[6%] top-[58%] hidden md:block" />
      <div aria-hidden className="dot-grid absolute inset-0 -z-10" />
      <Spotlight />
      <FloatingCards />
      <div className="container-site flex flex-col items-center text-center">
        <Link
          href="/features"
          style={d(0)}
          className="intro-pop group mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-sm text-text shadow-e1 backdrop-blur transition-shadow hover:shadow-e2"
        >
          <span className="pulse-dot size-2 rounded-full bg-primary" aria-hidden />
          <span>
            <span className="font-medium text-ink">New:</span> track your brand across {engines.length} AI engines
          </span>
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>

        <h1 id="hero-title" className="h1 max-w-4xl">
          {LINE1.map((w, i) => (
            <span key={i} className="intro inline-block" style={d(120 + i * 70)}>
              {w}&nbsp;
            </span>
          ))}
          <span className="intro inline-block" style={d(120 + LINE1.length * 70)}>
            <span className="text-gradient text-gradient-shimmer">or your competitor?</span>
          </span>
        </h1>
        <p className="intro prose-width mt-6 text-lg text-text sm:text-xl" style={d(750)}>
          Your customers stopped scrolling Google. They&apos;re asking ChatGPT, Gemini and Perplexity who to trust. See exactly what AI says about you, free, in 30 seconds.
        </p>

        <div className="intro-pop mt-10 flex w-full justify-center" style={d(900)}>
          <HeroScanner source="hero" />
        </div>

        {/* TODO: replace placeholder numbers with real client data before launch */}
        <p style={d(1100)} className="intro mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted">
          <span className="inline-flex text-green" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} className="size-4 fill-current" aria-hidden />
            ))}
          </span>
          <span>Trusted by 500+ dealerships &amp; practices</span>
          <span aria-hidden>·</span>
          <span>No credit card</span>
          <span aria-hidden>·</span>
          <span>No obligation</span>
        </p>
      </div>
    </section>
  );
}
