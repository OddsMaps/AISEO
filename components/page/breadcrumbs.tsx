import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbs, graph } from "@/lib/schema";

/** Visible breadcrumbs + BreadcrumbList JSON-LD. Last item is the current page. */
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={graph(breadcrumbs(items))} />
      <nav aria-label="Breadcrumb" className="mb-6">
        <ol className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          <li><Link href="/" className="link-underline hover:text-ink">Home</Link></li>
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              <ChevronRight aria-hidden className="size-3.5" />
              {i === items.length - 1 ? <span aria-current="page" className="text-ink">{it.name}</span> : <Link href={it.path} className="link-underline hover:text-ink">{it.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
