import type { Metadata } from "next";
import { LegalPage } from "@/components/page/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "SMS Terms", description: "AISEO SMS Terms. Placeholder legal text: have your attorney replace this before launch.", path: "/sms-terms" });

export default function Page() {
  return <LegalPage title="SMS Terms" path="/sms-terms" kind="sms-terms" />;
}
