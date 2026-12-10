import type { Metadata } from "next";
import { LegalPage } from "@/components/page/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Privacy Policy: How ROAR Handles Your Data", description: "How ROAR collects, uses and protects the information you share through our website, free AI visibility review and strategy call booking.", path: "/privacy" });

export default function Page() {
  return <LegalPage title="Privacy Policy" path="/privacy" kind="privacy" />;
}
