import type { Metadata } from "next";
import { LegalPage } from "@/components/page/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Privacy Policy", description: "AISEO Privacy Policy. Placeholder legal text: have your attorney replace this before launch.", path: "/privacy" });

export default function Page() {
  return <LegalPage title="Privacy Policy" path="/privacy" kind="privacy" />;
}
