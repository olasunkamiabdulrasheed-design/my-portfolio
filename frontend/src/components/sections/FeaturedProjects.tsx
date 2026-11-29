import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

export function FeaturedProjects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="section-pad border-t border-line/60"
    >
      <div className="page-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              id="projects-heading"
              eyebrow="04 / Featured projects"
              title={
                <>
                  Selected work,{" "}
                  <span className="text-gradient">honestly framed.</span>
                </>
              }
              description="Six projects from the source portfolio. Each case study separates the reported scope from the details that still need documentation."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ButtonLink href="/projects" variant="secondary">
              All projects
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {projects.map((project, index) => (
            <Reveal
              key={project.slug}
              className={spans[index]}
              delay={0.04 * (index % 3)}
            >
              <ProjectCard
                project={project}
                priority={index === 0}
                className="h-full"
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.08}>
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-line/70 bg-white/[0.02] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-xs leading-5 text-muted">
              Project summaries and screenshots come from the original portfolio.
              Live demos, repositories, and outcome metrics were not provided.
            </p>
            <span className="shrink-0 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted/60">
              06 projects / source archive
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
