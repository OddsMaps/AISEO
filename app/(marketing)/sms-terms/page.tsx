import type { Metadata } from "next";
import { LegalPage } from "@/components/page/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "SMS Terms: ROAR Text Message Program", description: "How ROAR uses calls and text messages about your AI visibility review and strategy call, how often we message, and how to opt out at any time.", path: "/sms-terms" });

export default function Page() {
  return <LegalPage title="SMS Terms" path="/sms-terms" kind="sms-terms" />;
}
