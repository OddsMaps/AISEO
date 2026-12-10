import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { isValidDomain, normalizeDomain } from "@/lib/scan/normalize";
import { safeAudit } from "@/lib/scan/audit";
import { ScoreGauge } from "@/components/hero/score-gauge";
import { CTAButton } from "@/components/funnel/cta-button";
import { siteConfig } from "@/lib/config";

// Shareable result pages. noindex by default to avoid thin pages; shareable OG image per domain.
export function generateStaticParams() {
  return [{ domain: "example.com" }];
}

export async function generateMetadata({ params }: { params: Promise<{ domain: string }> }): Promise<Metadata> {
  const domain = normalizeDomain(decodeURIComponent((await params).domain));
  return {
    title: `Google Profile Audit for ${domain}`,
    description: `How the Google Business Profile for ${domain} stacks up against its real local competitors. Run your own free check with ${siteConfig.name}.`,
    robots: { index: false, follow: true },
    alternates: { canonical: `/report/${domain}` },
  };
}

async function Report({ params }: { params: Promise<{ domain: string }> }) {
  await connection(); // render per request
  const domain = normalizeDomain(decodeURIComponent((await params).domain));
  if (!isValidDomain(domain)) notFound();
  const r = await safeAudit(domain);
  const top = r.competitors[0];
  return (
    <div className="flex flex-col items-center text-center">
      <p className="eyebrow mb-3">Google profile audit</p>
      <h1 className="h2">{r.business?.name ?? domain}</h1>
      <p className="mt-2 text-muted">{r.business ? `${r.business.category ? `${r.business.category} · ` : ""}${domain}` : domain}</p>
      {r.status === "ok" ? (
        <>
          <div className="mt-8 rounded-[24px] border border-border bg-card p-8 shadow-e3">
            <ScoreGauge score={r.score} label={r.label} name="Google profile score" />
          </div>
          {top && top.threat !== "Low" && (
            <p className="prose-width mt-6 text-text">
              Biggest local threat: <span className="font-medium text-ink">{top.name}</span>. {top.reason}
            </p>
          )}
        </>
      ) : (
        <p className="prose-width mt-8 text-text">
          {r.status === "no_profile" ? `We could not find a Google Business Profile that links to ${domain}.` : "The live profile check is busy right now. Try again shortly."}
        </p>
      )}
      <p className="prose-width mt-8 text-lg text-text">Want a plan to beat your local competition in Google and AI answers? Book a free strategy call.</p>
      <div className="mt-6"><CTAButton source="report-page" /></div>
    </div>
  );
}

export default function ReportPage({ params }: { params: Promise<{ domain: string }> }) {
  return (
    <div className="container-site pb-24 pt-32">
      <Suspense fallback={<div className="mx-auto h-96 max-w-md skeleton rounded-[24px]" />}>
        <Report params={params} />
      </Suspense>
    </div>
  );
}
