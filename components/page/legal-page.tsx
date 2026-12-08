import { Breadcrumbs } from "./breadcrumbs";
import { LastUpdated } from "./page-hero";
import { siteConfig } from "@/lib/config";

const BODY: Record<string, { h: string; p: string }[]> = {
  privacy: [
    { h: "Information we collect", p: "Placeholder. Describe the data collected through forms (name, email, phone, website, business details), analytics and cookies." },
    { h: "How we use information", p: "Placeholder. Describe use for preparing AI visibility reviews, contacting you, and improving the service." },
    { h: "Sharing", p: "Placeholder. We do not sell personal information. Describe processors such as CRM, scheduling and analytics providers." },
    { h: "Your choices", p: "Placeholder. Describe how to access, correct or delete your data and opt out of communications." },
  ],
  terms: [
    { h: "Use of the site", p: "Placeholder. Describe acceptable use of the website and free tools." },
    { h: "No guarantees", p: "AI visibility scores on this site are estimates. We do not guarantee rankings or placement in any AI engine." },
    { h: "Limitation of liability", p: "Placeholder. Have your attorney draft this section." },
  ],
  "sms-terms": [
    { h: "Program description", p: `By opting in, you agree to receive calls and text messages from ${siteConfig.name} about your AI visibility review and strategy call. Message frequency varies.` },
    { h: "Opting out", p: "Reply STOP to any message to opt out. Reply HELP for help. Message and data rates may apply." },
    { h: "Consent", p: "Consent is not a condition of purchase. Placeholder: have your attorney confirm TCPA-compliant wording." },
  ],
};

export function LegalPage({ title, path, kind }: { title: string; path: string; kind: string }) {
  return (
    <div className="container-site max-w-3xl pb-24 pt-28 md:pt-32">
      <Breadcrumbs items={[{ name: title, path }]} />
      <h1 className="h2">{title}</h1>
      <LastUpdated date="2026-12-08" className="mt-2" />
      <p className="mt-6 rounded-[12px] border border-yellow/50 bg-yellow/10 p-4 text-sm text-ink">TODO: placeholder legal text. Have an attorney replace this before launch.</p>
      <div className="mt-8 space-y-8">
        {BODY[kind].map((s) => (
          <section key={s.h}><h2 className="h3 mb-2">{s.h}</h2><p className="text-text">{s.p}</p></section>
        ))}
      </div>
    </div>
  );
}
