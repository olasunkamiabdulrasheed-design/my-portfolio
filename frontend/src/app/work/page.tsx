import type { Metadata } from "next";
import { ArrowUpRight, CircleAlert } from "lucide-react";
import Link from "next/link";
import { ProjectsExplorer } from "@/components/sections/ProjectsExplorer";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { projectInventory } from "@/data/projects";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  alternates: { canonical: "/work" },
  description:
    "Verified projects by Eddie Mich with reported stacks, case studies, and an inventory of projects still awaiting source details.",
};

export const revalidate = 60;

export default async function WorkPage() {
  const projects = await getProjects();
  const categoryCount = new Set(
    projects.map((project) => project.category.split(" / ")[0]),
  ).size;

  return (
    <>
      <PageHero
        eyebrow={`Work archive / ${projects.length} verified projects`}
        title={
          <>
            Work that shows{" "}
            <span className="text-gradient">how I think.</span>
          </>
        }
        description="Every project carried over from the source portfolio, with its own reported stack and case study. Projects from the current brief that still need verification are kept in the inventory below rather than filled with guesses."
      >
        <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line/60 pt-6">
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              {String(projects.length).padStart(2, "0")}
            </p>
            <p className="mt-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
              Case studies
            </p>
          </div>
          <div className="h-9 w-px bg-line/80" aria-hidden="true" />
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              {String(categoryCount).padStart(2, "0")}
            </p>
            <p className="mt-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
              Categories
            </p>
          </div>
          <div className="h-9 w-px bg-line/80" aria-hidden="true" />
          <div>
            <p className="font-display text-2xl font-semibold text-white">
              {String(projectInventory.length).padStart(2, "0")}
            </p>
            <p className="mt-0.5 font-mono text-[0.56rem] uppercase tracking-[0.16em] text-muted">
              Awaiting details
            </p>
          </div>
          <ButtonLink
            href="/contact"
            variant="secondary"
            size="sm"
            className="sm:ml-auto"
          >
            Discuss a project
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        </div>
      </PageHero>

      <section className="pb-16 sm:pb-20" aria-label="Verified project index">
        <div className="page-shell">
          <ProjectsExplorer projects={projects} />
        </div>
      </section>

      <section
        className="border-t border-line/60 py-16 sm:py-20"
        aria-labelledby="inventory-heading"
      >
        <div className="page-shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="eyebrow">Project inventory / Needs input</p>
                <h2
                  id="inventory-heading"
                  className="mt-3 text-3xl font-semibold text-white sm:text-4xl"
                >
                  Named projects still awaiting verification.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
                  These names come from the current brief. No description,
                  stack, role, or URL has been invented for them. Send the
                  verified details and each entry can be promoted into a full
                  case study.
                </p>
              </div>
              <Badge variant="outline">
                {projectInventory.length} entries
              </Badge>
            </div>
          </Reveal>

          <ul className="mt-8 divide-y divide-line/70 overflow-hidden rounded-2xl border border-line/80">
            {projectInventory.map((item, index) => (
              <li
                key={item.slug}
                className="flex flex-col gap-3 bg-white/[0.015] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 font-mono text-[0.6rem] text-muted/60">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white/85">
                      {item.title}
                    </p>
                    <p className="mt-1 max-w-2xl text-xs leading-5 text-muted">
                      {item.note}
                    </p>
                  </div>
                </div>
                <span className="flex shrink-0 items-center gap-1.5 self-start rounded-full border border-amber-300/25 bg-amber-300/[0.04] px-2.5 py-1 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-amber-200/80 sm:self-center">
                  <CircleAlert className="h-3 w-3" aria-hidden="true" />
                  {item.status}
                </span>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs leading-5 text-muted/70">
            Possible duplicates are flagged rather than merged silently. For
            example, Truly Asake may be the brand behind the Fashion Design
            Website, and FASPAS Schools may be the same product as FASPAS
            Campus.
          </p>

          <Link
            href="/contact"
            className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-accent-soft"
          >
            Provide project details
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
