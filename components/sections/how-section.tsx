import { CTAButton } from "@/components/funnel/cta-button";
import { SectionHeader } from "./section-header";
import { HowItWorksTimeline } from "./how-it-works";

export function HowSection() {
  return (
    <section className="section bg-surface" aria-labelledby="how-title" id="how-it-works">
      <div className="container-site">
        <SectionHeader id="how-title" eyebrow="How it works" title={<>From invisible to <span className="text-gradient">recommended</span> in four steps</>} subtitle="A simple, proven process. You see exactly what we do and what it changes." />
        <HowItWorksTimeline />
        <div className="mt-12 flex justify-center">
          <CTAButton source="how-it-works" />
        </div>
      </div>
    </section>
  );
}
