import Link from "next/link";
import { siteConfig } from "@/lib/config";

// Traced from the brand files (transparent, #F55200). Ratios: wordmark 3937x1027, stamp 1931x1944.
const WORDMARK_RATIO = 3937 / 1027;

/** Header wordmark. `height` in px; width follows the artwork's ratio. */
export function Logo({ className = "", height = 26 }: { className?: string; height?: number }) {
  return (
    <Link href="/" className={`inline-flex items-center rounded-md ${className}`} aria-label={`${siteConfig.name} home`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- tiny static SVG; next/image adds nothing here */}
      <img src="/brand/roar-wordmark.svg" alt={siteConfig.name} width={Math.round(height * WORDMARK_RATIO)} height={height} className="block" style={{ height, width: "auto" }} />
    </Link>
  );
}

/** Brand stamp: the R with the roaring cat. Decorative unless a label is passed. */
export function BrandStamp({ size = 40, className = "", label }: { size?: number; className?: string; label?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static SVG
    <img src="/brand/roar-mark.svg" alt={label ?? ""} aria-hidden={label ? undefined : true} width={size} height={size} className={`block ${className}`} style={{ width: size, height: size, objectFit: "contain" }} />
  );
}
