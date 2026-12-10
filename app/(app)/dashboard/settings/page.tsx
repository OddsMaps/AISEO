import type { Metadata } from "next";
import { SiteFavicon } from "@/components/app/site-favicon";
import { PageHeader, Panel, Pill } from "@/components/app/ui";
import { workspace } from "@/lib/app/demo";

export const metadata: Metadata = { title: "Settings" };

const field = "h-11 w-full rounded-xl border border-border bg-card px-3.5 text-[14px] text-ink outline-none focus:ring-2 focus:ring-primary/60";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Your business details and who on your team can see this dashboard." />
      <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <Panel title="Business">
          <div className="mb-5 flex items-center gap-3">
            <SiteFavicon domain={workspace.domain} className="size-12 rounded-xl border border-border bg-white p-1.5" />
            <div>
              <p className="font-semibold text-ink">{workspace.business}</p>
              <p className="text-[13px] text-muted">{workspace.domain}</p>
            </div>
          </div>
          <form className="grid gap-4 sm:grid-cols-2">
            <label className="text-[13px] font-medium text-ink">Business name<input className={`${field} mt-1.5`} defaultValue={workspace.business} /></label>
            <label className="text-[13px] font-medium text-ink">Website<input className={`${field} mt-1.5`} defaultValue={workspace.domain} /></label>
            <label className="text-[13px] font-medium text-ink sm:col-span-2">Service area<input className={`${field} mt-1.5`} defaultValue={workspace.location} /></label>
          </form>
        </Panel>
        <Panel title="Team" subtitle="People who can log in">
          <ul className="space-y-3">
            {[{ n: "Owner", e: "owner@" + workspace.domain, r: "Admin" }, { n: "Office manager", e: "office@" + workspace.domain, r: "Viewer" }].map((m) => (
              <li key={m.e} className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-ink text-[12px] font-semibold text-bg">{m.n[0]}</span>
                <div className="min-w-0 flex-1"><p className="text-[14px] font-medium text-ink">{m.n}</p><p className="truncate text-[12px] text-muted">{m.e}</p></div>
                <Pill tone={m.r === "Admin" ? "orange" : "outline"}>{m.r}</Pill>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
