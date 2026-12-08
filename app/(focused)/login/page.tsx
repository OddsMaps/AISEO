import type { Metadata } from "next";
import { AuthSplit } from "@/components/page/auth-split";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Log In", description: "Log In to your AISEO AI visibility dashboard.", path: "/login", noindex: true });

export default function Page() {
  return <AuthSplit mode="login" />;
}
