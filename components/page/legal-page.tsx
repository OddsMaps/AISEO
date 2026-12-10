import { Breadcrumbs } from "./breadcrumbs";
import { LastUpdated } from "./page-hero";
import { siteConfig } from "@/lib/config";

const BODY: Record<string, { h: string; p: string }[]> = {
  privacy: [
    { h: "Who we are", p: `${siteConfig.name} provides AI search visibility services. This policy explains how we handle information collected through ${siteConfig.url}. Questions can be sent to ${siteConfig.contact.email}.` },
    { h: "Information we collect", p: "When you request a free AI visibility review, book a call, subscribe or contact us, we collect what you enter, such as your name, email, phone number, business website and details about your business. We also collect standard usage data, such as pages viewed, device and browser type and approximate location, through cookies and analytics tools including Google Analytics." },
    { h: "How we use information", p: "We use your information to prepare your AI visibility review, respond to you, schedule and hold strategy calls, send updates you asked for, and improve our website and services. We do not sell your personal information." },
    { h: "Sharing", p: "We share information only with service providers that help us run our business, such as hosting, analytics, scheduling, email and CRM providers, and only for those purposes. We may also disclose information when required by law or to protect our rights." },
    { h: "Cookies and analytics", p: "We use cookies and similar technologies to understand how visitors use the site. You can block or delete cookies in your browser settings. Some parts of the site may not work as intended without them." },
    { h: "Data retention and security", p: "We keep personal information only as long as needed for the purposes above or as required by law, and we use reasonable technical and organizational safeguards to protect it." },
    { h: "Your choices", p: `You can ask us to access, correct or delete your personal information, or opt out of marketing emails at any time by using the unsubscribe link or emailing ${siteConfig.contact.email}. Depending on where you live, you may have additional rights under local privacy laws.` },
    { h: "Changes to this policy", p: "We may update this policy from time to time. The date at the top of this page shows when it last changed." },
  ],
  terms: [
    { h: "Acceptance of these terms", p: `By using ${siteConfig.url} and its free tools, you agree to these terms. If you do not agree, please do not use the site.` },
    { h: "Use of the site", p: "You may use the site and its free tools for lawful purposes only. Do not attempt to disrupt the site, scrape it at scale, misuse the scanning tools, or submit information you do not have the right to share." },
    { h: "No guarantees", p: "AI visibility scores and reports on this site are estimates based on sampled AI answers at a point in time. AI engines change their answers often, and we do not guarantee rankings, recommendations or placement in any AI engine or search engine." },
    { h: "Intellectual property", p: `The site's content, design, logos and tools belong to ${siteConfig.name} and may not be copied or reused without permission, except for quoting brief excerpts with attribution.` },
    { h: "Services", p: "Paid services are provided under a separate written agreement. If that agreement conflicts with these terms, the agreement controls." },
    { h: "Limitation of liability", p: `The site is provided "as is" without warranties of any kind. To the fullest extent permitted by law, ${siteConfig.name} is not liable for indirect, incidental or consequential damages arising from your use of the site or its free tools.` },
    { h: "Changes and contact", p: `We may update these terms from time to time. Continued use of the site means you accept the updated terms. Questions can be sent to ${siteConfig.contact.email}.` },
  ],
  "sms-terms": [
    { h: "Program description", p: `By opting in, you agree to receive calls and text messages from ${siteConfig.name} about your AI visibility review and strategy call, including confirmations and reminders. Message frequency varies.` },
    { h: "Opting out", p: "Reply STOP to any message to opt out. Reply HELP for help. Message and data rates may apply." },
    { h: "Consent", p: "Consent to receive messages is not a condition of any purchase. You can withdraw consent at any time." },
    { h: "Privacy", p: "Phone numbers collected for this program are not sold or shared with third parties for their marketing. See our Privacy Policy for details." },
  ],
};

export function LegalPage({ title, path, kind }: { title: string; path: string; kind: string }) {
  return (
    <div className="container-site max-w-3xl pb-24 pt-28 md:pt-32">
      <Breadcrumbs items={[{ name: title, path }]} />
      <h1 className="h2">{title}</h1>
      <LastUpdated date="2026-12-10" className="mt-2" />
      <div className="mt-8 space-y-8">
        {BODY[kind].map((s) => (
          <section key={s.h}><h2 className="h3 mb-2">{s.h}</h2><p className="text-text">{s.p}</p></section>
        ))}
      </div>
    </div>
  );
}
