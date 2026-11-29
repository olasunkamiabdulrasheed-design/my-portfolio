import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { currentStack, skillGroups } from "@/data/skills";

export function SkillsPreview() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-preview-heading"
      className="section-pad border-t border-line/60"
    >
      <div className="page-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              id="skills-preview-heading"
              eyebrow="02 / Technical profile"
              title={
                <>
                  A working stack,{" "}
                  <span className="text-gradient">not a list.</span>
                </>
              }
              description="Frontend, mobile, backend, and data technologies organized by how they are used — without arbitrary proficiency scores."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <ButtonLink href="/skills" variant="secondary">
              Full technical profile
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {skillGroups.map((group, index) => (
            <Reveal key={group.id} delay={0.04 * index}>
              <div className="h-full rounded-2xl border border-line/80 bg-panel/55 p-4">
                <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted">
                  0{index + 1} / {group.label}
                </p>
                <p className="mt-3 text-sm text-white/80">
                  {group.items.slice(0, 4).join(" · ")}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-accent/20 bg-accent/[0.055] px-5 py-4">
            <p className="mr-2 font-mono text-[0.56rem] uppercase tracking-[0.14em] text-accent-soft">
              Current build
            </p>
            {currentStack.map((item) => (
              <Badge key={item} variant="accent">
                {item}
              </Badge>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
