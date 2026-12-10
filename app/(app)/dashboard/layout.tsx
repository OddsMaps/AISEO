import type { Metadata } from "next";
import { headers } from "next/headers";
import { Suspense } from "react";
import { AppBaseProvider } from "@/components/app/app-link";
import { Sidebar } from "@/components/app/sidebar";
import { Topbar } from "@/components/app/topbar";

export const metadata: Metadata = {
  title: { default: "Dashboard", template: "%s | ROAR App" },
  robots: { index: false, follow: false },
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<div className="min-h-svh bg-bg" />}>
      <AppShell>{children}</AppShell>
    </Suspense>
  );
}

async function AppShell({ children }: { children: React.ReactNode }) {
  // On app.* hosts the dashboard sits at the root; elsewhere (localhost, previews) under /dashboard.
  const host = (await headers()).get("host") ?? "";
  const base = /^app\./i.test(host) ? "" : "/dashboard";
  return (
    <AppBaseProvider base={base}>
      <div className="flex min-h-svh bg-bg">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main id="main" className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="mx-auto max-w-[1280px]">{children}</div>
          </main>
        </div>
      </div>
    </AppBaseProvider>
  );
}
