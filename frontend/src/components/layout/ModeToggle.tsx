"use client";

import { Briefcase, Users } from "lucide-react";
import { useMode } from "@/hooks/useMode";
import { cn } from "@/lib/utils";
import type { Mode } from "@/types";

const options: Array<{ value: Mode; label: string; icon: typeof Briefcase }> = [
  { value: "recruiter", label: "Recruiter", icon: Briefcase },
  { value: "client", label: "Client", icon: Users },
];

interface ModeToggleProps {
  className?: string;
  compact?: boolean;
}

export function ModeToggle({ className, compact }: ModeToggleProps) {
  const { mode, setMode } = useMode();

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border border-line bg-white/[0.035] p-1",
        className,
      )}
      role="group"
      aria-label="Choose your portfolio view"
    >
      {options.map((option) => {
        const Icon = option.icon;
        const active = mode === option.value;

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setMode(option.value)}
            aria-pressed={active}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[0.62rem] uppercase tracking-[0.13em] transition-all duration-300",
              active
                ? "bg-accent text-white shadow-[0_8px_24px_-12px_var(--accent)]"
                : "text-muted hover:text-white",
            )}
          >
            <Icon className="h-3 w-3" aria-hidden="true" />
            {compact ? null : option.label}
            {compact ? <span className="sr-only">{option.label}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
