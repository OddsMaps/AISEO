import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function RelatedLinks({ title = "Related", links }: { title?: string; links: { title: string; href: string; description?: string }[] }) {
  if (!links.length) return null;
  return (
    <section className="section pt-0" aria-labelledby="related-title">
      <div className="container-site">
        <h2 id="related-title" className="h3 mb-6">{title}</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group flex h-full flex-col rounded-[20px] border border-border bg-card p-5 shadow-e1 transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-e3">
                <span className="font-display text-lg font-semibold text-ink">{l.title}</span>
                {l.description && <span className="mt-1 text-sm text-text">{l.description}</span>}
                <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-primary">Read more <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
