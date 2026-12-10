import type { Metadata } from "next";
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import type { FAQ } from "@/lib/content/faqs";
import { PageHero } from "@/components/page/page-hero";
import { CTAButton } from "@/components/funnel/cta-button";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/config";
import { faqPage, graph, ORG_ID, organization, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "./contact-form";
import { SocialLinks } from "@/components/layout/social-links";

export const metadata: Metadata = pageMetadata({
  absoluteTitle: "Contact ROAR | AI Search Visibility Team in New York",
  title: "Contact",
  description: "Questions about AI search visibility for your business or agency? Contact the ROAR team, or book a free strategy call directly.",
  path: "/contact",
});

const FAQS: FAQ[] = [
  { q: "How fast does ROAR reply?", a: "We reply to every message within one business day. If you book a strategy call, you pick a time that works for you and get your AI visibility review on the call." },
  { q: "Is the AI visibility review really free?", a: "Yes. The review shows what ChatGPT, Gemini, Perplexity and Google AI say about your business today, who they recommend instead, and what to fix first. There is no obligation." },
  { q: "Do you work with businesses outside New York?", a: "Yes. ROAR is based in New York City and works with businesses across the United States, in any industry where customers ask AI for recommendations." },
  { q: "How much does ROAR cost?", a: "Every plan is custom, based on your markets, competitors and goals. We share a plan after the free review, so you only pay for what will move your AI visibility." },
];

export default function ContactPage() {
  const c = siteConfig.contact;
  return (
    <>
      <JsonLd data={graph({ ...webPage("ContactPage", `Contact ${siteConfig.name}`, "/contact"), about: { "@id": ORG_ID } }, organization(), faqPage(FAQS))} />
      <PageHero crumbs={[{ name: "Contact", path: "/contact" }]} eyebrow="Contact" title="Talk to a real person" answer="Send us a note and we'll reply within one business day. Want answers faster? Book a free strategy call." />
      <section className="section pt-0">
        <div className="container-site grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[24px] border border-border bg-card p-6 shadow-e2 sm:p-8"><ContactForm /></div>
          <div className="space-y-4">
            <div className="rounded-[24px] border border-border bg-primary-soft p-6">
              <CalendarDays className="size-6 text-primary" />
              <p className="mt-3 font-display text-xl font-semibold text-ink">Prefer to talk?</p>
              <p className="mt-1 text-text">Book a free strategy call and get your AI visibility review.</p>
              <div className="mt-4"><CTAButton source="contact-page" short size="md" /></div>
            </div>
            <address className="space-y-3 rounded-[24px] border border-border bg-card p-6 not-italic shadow-e1">
              <p className="flex items-center gap-3 text-text"><Mail className="size-5 text-primary" /><a href={`mailto:${c.email}`} className="hover:text-primary">{c.email}</a></p>
              {c.phone ? <p className="flex items-center gap-3 text-text"><Phone className="size-5 text-primary" /><a href={`tel:${c.phone}`} className="hover:text-primary">{c.phone}</a></p> : null}
              <p className="flex items-start gap-3 text-text"><MapPin className="mt-0.5 size-5 shrink-0 text-primary" /><span>{siteConfig.name}<br />{c.address.street}<br />{c.address.city}, {c.address.region} {c.address.postalCode}</span></p>
              <SocialLinks className="pt-1" />
            </address>
          </div>
        </div>
      </section>
      <section className="section pt-0" aria-labelledby="contact-faq">
        <div className="container-site max-w-3xl">
          <h2 id="contact-faq" className="h2 mb-6">Common questions</h2>
          <div className="space-y-6">
            {FAQS.map((f) => (
              <div key={f.q}><h3 className="font-display text-lg font-semibold text-ink">{f.q}</h3><p className="mt-2 text-text">{f.a}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
