"use client";

import Link from "next/link";
import { Fragment, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Layers3,
  MousePointer2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";
import { projects } from "@/data/projects";
import { cn } from "@/lib/utils";

export function ArchitectureExplorer() {
  const [selectedSlug, setSelectedSlug] = useState(projects[0]?.slug ?? "");
  const [selectedNode, setSelectedNode] = useState(
    projects[0]?.architecture[0]?.id ?? "",
  );

  const project = projects.find((item) => item.slug === selectedSlug) ?? projects[0];
  const node =
    project?.architecture.find((item) => item.id === selectedNode) ??
    project?.architecture[0];

  if (!project) {
    return (
      <EmptyState
        title="No project maps yet"
        description="Add a project to the content layer to render an architecture view."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-[1.6rem] border border-line/80 bg-panel/60">
      <div className="flex flex-col gap-3 border-b border-line/70 p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-line bg-white/[0.035] text-accent-soft">
            <Layers3 className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-white/55">
              Project architecture explorer
            </p>
            <p className="mt-0.5 font-mono text-[0.52rem] text-white/25">
              reported stack / not a deployment audit
            </p>
          </div>
        </div>
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-white/55 transition hover:text-white"
        >
          Open case study
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <div className="border-b border-line/70 p-4">
        <div className="scrollbar-thin flex gap-2 overflow-x-auto pb-1">
          {projects.map((item) => (
            <button
              key={item.slug}
              type="button"
              onClick={() => {
                setSelectedSlug(item.slug);
                setSelectedNode(item.architecture[0]?.id ?? "");
              }}
              aria-pressed={item.slug === project.slug}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1.5 text-left font-mono text-[0.58rem] uppercase tracking-[0.12em] transition",
                item.slug === project.slug
                  ? "border-accent/40 bg-accent/15 text-accent-soft"
                  : "border-line text-muted hover:border-white/20 hover:text-white",
              )}
            >
              {item.title}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex flex-col gap-2 lg:flex-row lg:items-stretch">
          {project.architecture.map((item, index) => (
            <Fragment key={item.id}>
              <button
                type="button"
                onClick={() => setSelectedNode(item.id)}
                aria-pressed={node?.id === item.id}
                className={cn(
                  "group relative flex-1 rounded-2xl border p-4 text-left transition-all duration-300",
                  node?.id === item.id
                    ? "border-accent/45 bg-accent/[0.09]"
                    : "border-line/80 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[0.52rem] uppercase tracking-[0.14em] text-muted">
                    {item.kicker}
                  </span>
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      item.kind === "note" ? "bg-amber-300" : "bg-accent",
                    )}
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-white/85">
                  {item.label}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {item.tags.length > 0 ? (
                    item.tags.map((tag) => (
                      <Badge key={tag} variant="muted" className="px-2 py-0.5">
                        {tag}
                      </Badge>
                    ))
                  ) : (
                    <span className="font-mono text-[0.55rem] text-muted/50">
                      open item
                    </span>
                  )}
                </div>
              </button>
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

        <div
          className="mt-4 rounded-2xl border border-line/70 bg-ink/45 p-4"
          aria-live="polite"
        >
          <div className="flex items-center gap-2">
            <MousePointer2 className="h-3.5 w-3.5 text-accent-soft" aria-hidden="true" />
            <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted">
              Selected layer
            </p>
          </div>
          <p className="mt-2 text-sm font-semibold text-white/85">{node?.label}</p>
          <p className="mt-1 max-w-2xl text-xs leading-5 text-muted">
            {node?.detail}
          </p>
          <p className="mt-3 text-[0.65rem] leading-5 text-muted/55">
            This map is derived from the technology tags in the source portfolio.
            It is not a verified deployment topology or implementation diagram.
          </p>
        </div>
      </div>
    </div>
  );
}
