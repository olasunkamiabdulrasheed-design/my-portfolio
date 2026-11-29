import { ArchitectureExplorer } from "@/components/sections/ArchitectureExplorer";
import { Terminal } from "@/components/sections/Terminal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Lab() {
  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="section-pad border-t border-line/60"
    >
      <div className="page-shell">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal>
            <SectionHeading
              id="lab-heading"
              eyebrow="05 / Interactive lab"
              title={
                <>
                  Look under the{" "}
                  <span className="text-gradient">interface.</span>
                </>
              }
              description="Two small interfaces for exploring the content layer: a command shell and a project stack map. Both are frontend-only for now."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-xs text-sm leading-6 text-muted lg:text-right">
              Useful, not decorative. The terminal reads local data; the
              architecture map derives layers from the reported stack.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
          <Reveal className="min-w-0">
            <Terminal />
          </Reveal>
          <Reveal className="min-w-0" delay={0.08}>
            <ArchitectureExplorer />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
