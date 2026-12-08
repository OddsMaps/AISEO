import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { Aurora } from "@/components/motion/aurora";
import { HeroScanner } from "@/components/hero/hero-scanner";
import { engines } from "@/lib/config";

/** Server-rendered copy with the scanner as a client island. */
export function Hero() {
  return (
    <section className="relative isolate flex min-h-[92svh] items-center overflow-hidden pb-16 pt-32" aria-labelledby="hero-title">
      <Aurora />
      <div aria-hidden className="dot-grid absolute inset-0 -z-10" />
      <div className="container-site flex flex-col items-center text-center">
        <Link
          href="/features"
          className="group mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1.5 text-sm text-text shadow-e1 backdrop-blur transition-shadow hover:shadow-e2"
        >
          <span className="pulse-dot size-2 rounded-full bg-green" aria-hidden />
          <span>
            <span className="font-medium text-ink">New:</span> track your brand across {engines.length} AI engines
          </span>
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </Link>

        <h1 id="hero-title" className="h1 max-w-4xl">
          Is AI recommending your business — <span className="text-gradient text-gradient-shimmer">or your competitor?</span>
        </h1>
        <p className="prose-width mt-6 text-lg text-text sm:text-xl">
          Your customers stopped scrolling Google. They&apos;re asking ChatGPT, Gemini and Perplexity who to trust. See exactly what AI says about you — free, in 30 seconds.
        </p>

        <div className="mt-10 flex w-full justify-center">
          <HeroScanner source="hero" />
        </div>

        {/* TODO: replace placeholder numbers with real client data before launch */}
        <p className="mt-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm text-muted">
          <span className="inline-flex text-yellow" aria-label="5 out of 5 stars">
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
