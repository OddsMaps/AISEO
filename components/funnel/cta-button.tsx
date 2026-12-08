"use client";
import { Button, type ButtonProps } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { siteConfig } from "@/lib/config";
import { useFunnel } from "./funnel-context";

/** Every CTA on the site opens the same funnel, tagged with its source section. */
export function CTAButton({
  source,
  short,
  magnetic,
  children,
  variant = "glow",
  size = "lg",
  ...props
}: { source: string; short?: boolean; magnetic?: boolean } & ButtonProps) {
  const { open } = useFunnel();
  const btn = (
    <Button variant={variant} size={size} arrow onClick={() => open({ sourceSection: source })} {...props}>
      {children ?? (short ? siteConfig.cta.short : siteConfig.cta.long)}
    </Button>
  );
  return magnetic ? <Magnetic>{btn}</Magnetic> : btn;
}
