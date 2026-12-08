import type { Metadata } from "next";
import { ApplyFunnel } from "./apply-funnel";

export const metadata: Metadata = {
  title: "Apply for Your Free AI Visibility Review",
  description: "Answer 8 quick questions to get your free AI visibility review and strategy call.",
  robots: { index: false, follow: true },
};

export default function ApplyPage() {
  return (
    <div className="container-site pb-16">
      <h1 className="sr-only">Get your free AI visibility review</h1>
      <div className="mx-auto max-w-5xl overflow-hidden rounded-[24px] border border-border bg-card shadow-e2">
        <ApplyFunnel />
      </div>
    </div>
  );
}
