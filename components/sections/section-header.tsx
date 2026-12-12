import { cn } from "@/lib/utils";

export function SectionHeader({
  eyebrow, title, subtitle, align = "center", id, className,
}: { eyebrow?: string; title: React.ReactNode; subtitle?: React.ReactNode; align?: "center" | "left"; id?: string; className?: string }) {
  return (
    <div className={cn("mb-12 md:mb-16", align === "center" && "mx-auto max-w-3xl text-center", className)} data-reveal>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 id={id} className="h2"><span className="scroll-fill">{title}</span></h2>
      {subtitle && <p className={cn("mt-4 text-lg text-text", align === "center" ? "mx-auto prose-width" : "prose-width")}>{subtitle}</p>}
    </div>
  );
}
