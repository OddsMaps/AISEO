import Image from "next/image";
import { Aurora } from "@/components/motion/aurora";
import { HeroScanner } from "@/components/hero/hero-scanner";
import { siteConfig } from "@/lib/config";
import { PauseOffscreen } from "@/components/motion/pause-offscreen";

export function FinalCTA() {
  return (
    <section className="forest noise fade-top fade-from-surface relative isolate overflow-hidden py-24 md:py-32" aria-labelledby="final-cta-title">
      <span aria-hidden className="band-bloom" />
      <Image src="/art/silk-dark-3.webp" alt="" fill sizes="100vw" aria-hidden className="silk-drift -z-10 object-cover opacity-60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,transparent,#141212_85%)]" />
      <Aurora />
      <PauseOffscreen />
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
