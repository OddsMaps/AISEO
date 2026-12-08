import { Plus } from "lucide-react";
import type { FAQ } from "@/lib/content/faqs";
import { SectionHeader } from "./section-header";

/** Native <details> accordion: every answer is in the server HTML. Pair with FAQPage JSON-LD. */
export function FAQList({ faqs }: { faqs: FAQ[] }) {
  return (
    <div className="divide-y divide-border rounded-[20px] border border-border bg-card shadow-e1">
      {faqs.map((f) => (
        <details key={f.q} className="faq group px-5 sm:px-6">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-left font-display text-lg font-medium text-ink">
            <h3 className="font-display text-lg font-medium">{f.q}</h3>
            <span className="faq-icon grid size-8 shrink-0 place-items-center rounded-full bg-surface text-primary transition-transform duration-300 ease-standard group-hover:bg-primary-soft">
              <Plus className="size-4" />
            </span>
          </summary>
          <p className="prose-width pb-5 text-text">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function FAQSection({ faqs, title = "Frequently asked questions" }: { faqs: FAQ[]; title?: string }) {
  return (
    <section className="section bg-surface" aria-labelledby="faq-title">
      <div className="container-site max-w-3xl">
        <SectionHeader id="faq-title" eyebrow="FAQ" title={title} />
        <div data-reveal>
          <FAQList faqs={faqs} />
        </div>
      </div>
    </section>
  );
}
