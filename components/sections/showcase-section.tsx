import { ProductShowcase } from "@/components/dashboard/product-showcase";
import { CTAButton } from "@/components/funnel/cta-button";
import { SectionHeader } from "./section-header";

export function ShowcaseSection() {
  return (
    <section className="forest section fade-top fade-from-surface fade-bottom fade-to-surface overflow-hidden" aria-labelledby="showcase-title">
      <span aria-hidden className="band-bloom" />
      <div className="mx-auto w-full max-w-[1320px] px-6">
        <SectionHeader id="showcase-title" eyebrow="The platform" title={<>See exactly where AI <span className="text-gradient">recommends you</span></>} subtitle="One dashboard for your AI visibility: share of voice against competitors, every buyer prompt by engine, and the sources AI trusts." />
        <ProductShowcase />
        <div className="mt-12 flex justify-center">
          <CTAButton source="showcase" />
        </div>
      </div>
    </section>
  );
}
