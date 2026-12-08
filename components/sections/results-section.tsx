import { featuredCase, testimonials } from "@/lib/content/home";
import { CTAButton } from "@/components/funnel/cta-button";
import { SectionHeader } from "./section-header";
import { BeforeAfter } from "./before-after";
import { TestimonialCarousel } from "./testimonial-carousel";

export function ResultsSection() {
  return (
    <section className="section" aria-labelledby="results-title">
      <div className="container-site">
        <SectionHeader id="results-title" eyebrow="Results" title={<>What happens when AI <span className="text-gradient">starts recommending you</span></>} subtitle="Illustrative example. Real client case studies will replace these placeholders before launch." />
        <div className="grid gap-8 lg:grid-cols-2">
          <div data-reveal>
            <p className="mb-3 text-sm font-medium text-muted">Featured case study · {featuredCase.client}</p>
            <BeforeAfter before={featuredCase.before} after={featuredCase.after} />
            <dl className="mt-4 grid grid-cols-3 gap-3">
              {featuredCase.metrics.map((m) => (
                <div key={m.label} className="rounded-[16px] border border-border bg-card p-4 shadow-e1">
                  <dd className="font-display text-2xl font-bold text-ink">{m.value}</dd>
                  <dt className="mt-1 text-xs text-muted">{m.label}</dt>
                </div>
              ))}
            </dl>
          </div>
          <div data-reveal style={{ "--reveal-i": 2 } as React.CSSProperties}>
            <p className="mb-3 text-sm font-medium text-muted">What clients say</p>
            <TestimonialCarousel items={testimonials} />
          </div>
        </div>
        <div className="mt-12 flex justify-center">
          <CTAButton source="results" />
        </div>
      </div>
    </section>
  );
}
