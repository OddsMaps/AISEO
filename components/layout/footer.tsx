import Link from "next/link";
import { footerNav, legalNav } from "@/lib/content/nav";
import { siteConfig } from "@/lib/config";
import { BrandStamp, Logo } from "./logo";
import { NewsletterForm } from "./newsletter-form";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="forest relative mt-auto overflow-hidden border-t border-transparent" data-footer>
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-[image:var(--gradient)] opacity-60" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 right-[-4rem] hidden opacity-[0.06] lg:block">
        <BrandStamp size={420} />
      </div>
      <div className="container-site grid gap-12 py-16 lg:grid-cols-[1.3fr_repeat(4,1fr)]">
        <div className="space-y-5">
          <div className="flex items-center gap-3">
            <BrandStamp size={44} />
            <Logo height={24} />
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted">{siteConfig.definition}</p>
          <div>
            <p className="mb-2 text-sm font-medium text-ink">AI search tips, monthly</p>
            <NewsletterForm />
          </div>
        </div>
        {footerNav.map((col) => (
          <div key={col.title}>
            <h2 className="mb-4 font-sans text-sm font-semibold text-ink">{col.title}</h2>
            <ul className="space-y-2.5">
              {col.items.map((it) => (
                <li key={it.href}>
                  <Link href={it.href} className="link-underline text-sm text-muted hover:text-ink">
                    {it.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-site flex flex-col gap-4 border-t border-border py-6 text-sm text-muted md:flex-row md:items-center">
        <p>
          © <CopyrightYear /> {siteConfig.legalName}. All rights reserved.
        </p>
        <span className="inline-flex items-center gap-2">
          <span className="pulse-dot size-2 rounded-full bg-green" aria-hidden /> All systems operational
        </span>
        <address className="not-italic md:ml-auto">
          <a href={`mailto:${siteConfig.contact.email}`} className="link-underline hover:text-ink">
            {siteConfig.contact.email}
          </a>
        </address>
        <ul className="flex gap-4">
          {legalNav.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="link-underline hover:text-ink">
                {l.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
