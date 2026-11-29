import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FieldShellProps {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  children: ReactNode;
  className?: string;
}

export function FieldShell({
  label,
  htmlFor,
  error,
  hint,
  optional,
  children,
  className,
}: FieldShellProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <label
          htmlFor={htmlFor}
          className="text-sm font-medium text-white/80"
        >
          {label}
          {optional ? (
            <span className="ml-1.5 font-mono text-[0.62rem] uppercase tracking-[0.12em] text-muted">
              optional
            </span>
          ) : null}
        </label>
        {hint ? <span className="text-xs text-muted">{hint}</span> : null}
      </div>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} className="text-xs text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
