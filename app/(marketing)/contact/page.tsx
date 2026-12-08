import type { Metadata } from "next";
import { CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/page/page-hero";
import { CTAButton } from "@/components/funnel/cta-button";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/lib/config";
import { graph, webPage } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = pageMetadata({
  title: "Contact AISEO",
  description: "Questions about AI search visibility for your business or agency? Contact the AISEO team, or book a free strategy call directly.",
  path: "/contact",
});

export default function ContactPage() {
  const c = siteConfig.contact;
  return (
    <>
      <JsonLd data={graph(webPage("ContactPage", `Contact ${siteConfig.name}`, "/contact"))} />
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
              <p className="flex items-center gap-3 text-text"><Phone className="size-5 text-primary" /><a href={`tel:${c.phone}`} className="hover:text-primary">{c.phone}</a></p>
              <p className="flex items-center gap-3 text-text"><MapPin className="size-5 text-primary" />{c.address}</p>
            </address>
          </div>
        </div>
      </section>
    </>
  );
}
