"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Funnel } from "@/components/funnel/funnel";
import { useFunnel } from "@/components/funnel/funnel-context";

function Inner() {
  const sp = useSearchParams();
  const { lastScan } = useFunnel();
  const domain = sp.get("domain") ?? lastScan?.domain ?? undefined;
  return <Funnel fullPage context={{ sourceSection: sp.get("source") ?? "apply-page", domain, scanResult: lastScan }} />;
}

export function ApplyFunnel() {
  return (
    <Suspense fallback={<div className="h-[640px]" />}>
      <Inner />
    </Suspense>
  );
}
