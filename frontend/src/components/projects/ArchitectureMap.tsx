import { Fragment } from "react";
import { ArrowRight, ChevronDown, Layers3 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ArchitectureMapProps {
  project: Project;
  className?: string;
}

export function ArchitectureMap({ project, className }: ArchitectureMapProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-line/80 bg-panel/55",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line/70 px-4 py-3">
        <div className="flex items-center gap-2">
          <Layers3 className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" />
          <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
            Reported stack map
          </p>
        </div>
        <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted/55">
          Not a deployment audit
        </span>
      </div>

      <div className="p-4">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
          {project.architecture.map((node, index) => (
            <Fragment key={node.id}>
              <div
                className={cn(
                  "flex-1 rounded-xl border p-3.5",
                  node.kind === "note"
                    ? "border-amber-300/20 bg-amber-300/[0.035]"
                    : "border-line/80 bg-white/[0.02]",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-mono text-[0.5rem] uppercase tracking-[0.14em] text-muted">
                    {node.kicker}
                  </p>
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      node.kind === "note" ? "bg-amber-300" : "bg-accent",
                    )}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold text-white/80">
                  {node.label}
                </p>
                <p className="mt-1.5 text-[0.68rem] leading-5 text-muted">
                  {node.detail}
                </p>
                {node.tags.length > 0 ? (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {node.tags.map((tag) => (
                      <Badge key={tag} variant="muted" className="px-2 py-0.5">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                ) : null}
              </div>
              {index < project.architecture.length - 1 ? (
                <>
                  <ArrowRight
                    className="hidden h-3.5 w-3.5 shrink-0 self-center text-line lg:block"
                    aria-hidden="true"
                  />
                  <ChevronDown
                    className="mx-auto h-3.5 w-3.5 text-line lg:hidden"
                    aria-hidden="true"
                  />
                </>
              ) : null}
            </Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
