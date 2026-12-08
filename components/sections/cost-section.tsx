import { SectionHeader } from "./section-header";
import { CostCalculator } from "./cost-calculator";

export function CostSection() {
  return (
    <section className="section bg-surface" aria-labelledby="cost-title">
      <div className="container-site">
        <SectionHeader id="cost-title" eyebrow="Cost of invisibility" title={<>What is being invisible to AI <span className="text-gradient">costing you?</span></>} subtitle="Move the sliders to estimate how much business goes to the competitors AI recommends instead of you." />
        <div data-reveal>
          <CostCalculator />
        </div>
      </div>
    </section>
  );
}
