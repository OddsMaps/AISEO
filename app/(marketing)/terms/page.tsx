import type { Metadata } from "next";
import { LegalPage } from "@/components/page/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Terms of Service", description: "AISEO Terms of Service. Placeholder legal text: have your attorney replace this before launch.", path: "/terms" });

export default function Page() {
  return <LegalPage title="Terms of Service" path="/terms" kind="terms" />;
}
