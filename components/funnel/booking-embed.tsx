"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import { useFunnel } from "./funnel-context";

/**
 * Embeds Cal.com or Calendly from NEXT_PUBLIC_BOOKING_URL, prefilled with
 * name/email/phone. Without a URL it shows a mock picker so the funnel
 * still works end-to-end in development.
 */
export function BookingEmbed({ name, email, phone }: { name: string; email: string; phone: string }) {
  const router = useRouter();
  const { close } = useFunnel();
  const url = siteConfig.bookingUrl;

  const src = useMemo(() => {
    if (!url) return "";
    const u = new URL(url);
    u.searchParams.set("name", name);
    u.searchParams.set("email", email);
    if (u.hostname.includes("calendly")) {
      u.searchParams.set("a1", phone);
      u.searchParams.set("embed_type", "Inline");
      u.searchParams.set("embed_domain", location.hostname);
    } else {
      u.searchParams.set("phone", phone);
      u.searchParams.set("embed", "true");
    }
    return u.toString();
  }, [url, name, email, phone]);

  useEffect(() => {
    if (!url) return;
    const onMsg = (e: MessageEvent) => {
      const d = e.data as { event?: string; type?: string; data?: { startTime?: string } } | undefined;
      const booked = d?.event === "calendly.event_scheduled" || d?.type === "bookingSuccessful" || d?.type === "bookingSuccessfulV2";
      if (!booked) return;
      done(d?.data?.startTime);
    };
    window.addEventListener("message", onMsg);
    return () => window.removeEventListener("message", onMsg);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);

  function done(startTime?: string) {
    track("call_booked");
    const prev = JSON.parse(sessionStorage.getItem("aiseo-booking") ?? "{}");
    sessionStorage.setItem("aiseo-booking", JSON.stringify({ ...prev, startTime }));
    close();
    router.push("/booked");
  }

  if (url) {
    return <iframe title="Book your strategy call" src={src} className="h-[640px] w-full rounded-[16px] border border-border bg-card" loading="lazy" />;
  }
  return <MockPicker onBook={done} />;
}

function MockPicker({ onBook }: { onBook: (iso: string) => void }) {
  const days = useMemo(() => {
    const out: Date[] = [];
    const d = new Date();
    while (out.length < 5) {
      d.setDate(d.getDate() + 1);
      if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
    }
    return out;
  }, []);
  const [day, setDay] = useState(0);
  const [slot, setSlot] = useState<string | null>(null);
  const slots = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"];

  function book() {
    if (!slot) return;
    const d = new Date(days[day]);
    const [hm, ap] = slot.split(" ");
    const [h, m] = hm.split(":").map(Number);
    d.setHours((h % 12) + (ap === "PM" ? 12 : 0), m, 0, 0);
    onBook(d.toISOString());
  }

  return (
    <div className="rounded-[16px] border border-border bg-card p-4">
      <p className="mb-3 flex items-center gap-2 text-xs text-muted">
        <CalendarDays className="size-4" /> Demo calendar. Set NEXT_PUBLIC_BOOKING_URL to show your Cal.com or Calendly.
      </p>
      <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
        {days.map((d, i) => (
          <button
            key={d.toISOString()}
            type="button"
            onClick={() => {
              setDay(i);
              setSlot(null);
            }}
            className={cn("min-w-20 rounded-[12px] border px-3 py-2 text-center text-sm", i === day ? "border-primary bg-primary-soft text-ink" : "border-border text-text hover:border-primary/50")}
          >
            <span className="block text-xs text-muted">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
            <span className="font-medium">{d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {slots.map((s) => (
          <button key={s} type="button" onClick={() => setSlot(s)} className={cn("h-11 rounded-[12px] border text-sm font-medium", slot === s ? "border-primary bg-primary text-on-primary" : "border-border text-ink hover:border-primary/50")}>
            {s}
          </button>
        ))}
      </div>
      <Button className="mt-4 w-full" size="lg" disabled={!slot} onClick={book} arrow>
        Confirm my call
      </Button>
    </div>
  );
}
