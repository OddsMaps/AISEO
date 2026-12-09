import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Aurora } from "@/components/motion/aurora";
import { Spotlight } from "@/components/motion/spotlight";
import { HeroScanner } from "@/components/hero/hero-scanner";
import { HeroPlanet } from "@/components/hero/hero-planet";
import { engines } from "@/lib/config";
import { PauseOffscreen } from "@/components/motion/pause-offscreen";

const d = (ms: number) => ({ "--d": ms }) as React.CSSProperties;
const LINE1 = "Is AI recommending your business,".split(" ");

/** Server-rendered copy with the scanner as a client island. */
export function Hero() {
  return (
    <section className="hero hero-dark forest relative isolate flex min-h-[100svh] flex-col items-center overflow-hidden pt-32 md:pt-40" aria-labelledby="hero-title">
      <Aurora />
      <PauseOffscreen />
      <Spotlight />
      <div aria-hidden className="hero-beam" />
      <div aria-hidden className="hero-rays" />
      <div className="container-site relative z-10 flex flex-col items-center text-center">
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
            <span key={i} className="intro inline-block" style={d(60 + i * 45)}>
              {w}&nbsp;
            </span>
          ))}
          <span className="intro inline-block" style={d(60 + LINE1.length * 45)}>
            <span className="text-gradient text-gradient-shimmer">or your competitor?</span>
          </span>
        </h1>
        <p className="intro prose-width mt-6 text-lg text-text sm:text-xl" style={d(380)}>
          Your customers stopped scrolling Google. They&apos;re asking ChatGPT, Gemini and Perplexity who to trust. See exactly what AI says about you, free, in 30 seconds.
        </p>

        <div className="intro-pop mt-10 flex w-full justify-center" style={d(480)}>
          <HeroScanner source="hero" showEngines={false} />
        </div>


      </div>
      <HeroPlanet />
    </section>
  );
}
