import type { Metadata } from "next";
import { AuthSplit } from "@/components/page/auth-split";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({ title: "Sign Up", description: "Sign Up to your AISEO AI visibility dashboard.", path: "/signup", noindex: true });

export default function Page() {
  return <AuthSplit mode="signup" />;
}
