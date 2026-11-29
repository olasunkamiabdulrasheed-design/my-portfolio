import { ArrowUpRight, Terminal, Workflow } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function LabPreview() {
  return (
    <section
      id="lab"
      aria-labelledby="lab-preview-heading"
      className="section-pad border-t border-line/60"
    >
      <div className="page-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              id="lab-preview-heading"
              eyebrow="05 / Engineering lab"
              title={
                <>
                  Look under the{" "}
                  <span className="text-gradient">interface.</span>
                </>
              }
              description="A separate space for the command shell and architecture explorer — the engineering thinking behind the presentation."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ButtonLink href="/lab" variant="secondary">
              Open the lab
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 md:grid-cols-2">
          {[
            {
              icon: Terminal,
              title: "Interactive terminal",
              body: "Read-only commands over the local content layer: projects, skills, contact, and view mode.",
            },
            {
              icon: Workflow,
              title: "Architecture explorer",
              body: "A layer-by-layer map of the reported stack for each project, with an honest open-item view.",
            },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={0.05 * index}>
                <div className="h-full rounded-2xl border border-line/80 bg-panel/55 p-5 sm:p-6">
                  <Icon className="h-5 w-5 text-accent-soft" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
