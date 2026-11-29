import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const variants = {
  default: "border-line bg-white/[0.035] text-white/65",
  accent: "border-accent/30 bg-accent/10 text-accent-soft",
  muted: "border-transparent bg-white/[0.04] text-muted",
  outline: "border-line text-white/55",
} as const;

interface BadgeProps extends ComponentProps<"span"> {
  variant?: keyof typeof variants;
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.64rem] uppercase tracking-[0.13em]",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
