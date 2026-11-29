import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft/80 focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50";

const variants = {
  primary:
    "bg-accent text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_18px_50px_-18px_var(--accent)] hover:-translate-y-0.5 hover:brightness-110",
  secondary:
    "border border-line bg-white/[0.035] text-white hover:border-white/25 hover:bg-white/[0.07]",
  ghost: "text-white/70 hover:bg-white/[0.06] hover:text-white",
  subtle:
    "border border-accent/25 bg-accent/10 text-accent-soft hover:border-accent/50 hover:bg-accent/15",
} as const;

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.95rem]",
} as const;

type ButtonVariant = keyof typeof variants;
type ButtonSize = keyof typeof sizes;

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ComponentProps<"button"> & ButtonStyleProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ComponentProps<typeof Link> & ButtonStyleProps) {
  return (
    <Link
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ExternalButtonLink({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ComponentProps<"a"> & ButtonStyleProps) {
  return (
    <a
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}
