"use client";
import { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRipple } from "./use-ripple";

export const buttonVariants = cva(
  "group relative isolate inline-flex select-none items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full font-medium transition-[transform,box-shadow,background-color,color] duration-200 ease-standard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 motion-safe:hover:-translate-y-0.5",
  {
    variants: {
      variant: {
        primary:
          "bg-primary text-on-primary shadow-e1 hover:bg-primary-hover hover:shadow-e2",
        secondary:
          "border border-border bg-card text-ink shadow-e1 hover:border-primary/40 hover:shadow-e2",
        ghost: "text-ink hover:bg-surface",
        glow: "sheen bg-primary text-on-primary shadow-e2 hover:bg-primary-hover hover:shadow-e3 before:absolute before:-inset-1 before:-z-10 before:rounded-full before:bg-[image:var(--gradient)] before:opacity-30 before:blur-lg before:transition-opacity hover:before:opacity-60",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-[15px]",
        lg: "h-12 px-6 text-base",
        xl: "h-14 px-8 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
  loadingText?: string;
  success?: boolean;
  arrow?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { className, variant, size, loading, loadingText, success, arrow, children, onPointerDown, disabled, ...props },
  ref,
) {
  const ripple = useRipple<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size }), className)}
      onPointerDown={(e) => {
        ripple(e);
        onPointerDown?.(e);
      }}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {/* Label keeps its width while the spinner crossfades in */}
      <span className={cn("inline-flex items-center gap-2 transition-opacity duration-200", (loading || success) && "opacity-0")}>
        {children}
        {arrow && (
          <ArrowRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2} />
        )}
      </span>
      {loading && (
        <span className="absolute inset-0 flex items-center justify-center gap-2">
          <Loader2 aria-hidden className="size-4 animate-spin" />
          {loadingText}
        </span>
      )}
      {success && !loading && (
        <span className="absolute inset-0 flex items-center justify-center">
          <Check aria-hidden className="size-5" strokeWidth={2.5} />
        </span>
      )}
    </button>
  );
});
