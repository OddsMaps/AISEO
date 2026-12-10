import type { Metadata } from "next";
import { LegalPage } from "@/components/page/legal-page";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Terms of Service for the ROAR Website", description: "The terms that apply when you use the ROAR website, free AI visibility tools and reports, including our no-guarantee policy on AI rankings.", path: "/terms" });

export default function Page() {
  return <LegalPage title="Terms of Service" path="/terms" kind="terms" />;
}
