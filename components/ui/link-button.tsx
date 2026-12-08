import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./button";

export function LinkButton({
  href,
  className,
  variant,
  size,
  arrow,
  children,
}: { href: string; className?: string; arrow?: boolean; children: React.ReactNode } & VariantProps<typeof buttonVariants>) {
  return (
    <Link href={href} className={cn(buttonVariants({ variant, size }), className)}>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" />}
    </Link>
  );
}
