import { Aurora } from "@/components/motion/aurora";
import { HeroScanner } from "@/components/hero/hero-scanner";
import { siteConfig } from "@/lib/config";

export function FinalCTA() {
  return (
    <section className="forest noise relative isolate overflow-hidden py-24 md:py-32" aria-labelledby="final-cta-title">
      <Aurora />
      <div className="container-site flex flex-col items-center text-center" data-reveal>
        <h2 id="final-cta-title" className="h2 max-w-3xl">
          Find out what AI is saying about you. <span className="text-gradient">Today.</span>
        </h2>
        <p className="prose-width mt-4 text-lg text-text">Run a free scan in 30 seconds, then get a custom plan on a no-pressure strategy call.</p>
        <div className="mt-10 flex w-full justify-center">
          <HeroScanner source="final-cta" />
        </div>
        <p className="mt-2 text-sm text-muted">{siteConfig.trustLine}</p>
      </div>
    </section>
  );
}
