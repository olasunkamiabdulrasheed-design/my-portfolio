import { Braces, Network, ShieldCheck } from "lucide-react";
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

        <Reveal delay={0.1}>
          <div className="mt-14 border-t border-line/70 pt-10">
            <div className="max-w-2xl">
              <p className="eyebrow">Engineering notes</p>
              <h2 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                Built to be inspectable.
              </h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                The lab is not a mock backend. It is a small, transparent layer
                over the same typed content the rest of the site uses.
              </p>
            </div>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {[
                {
                  icon: Braces,
                  title: "Typed content contracts",
                  body: "Projects, skills, and profile data share one schema. Replacing local reads with a Django API later does not change the component contracts.",
                },
                {
                  icon: Network,
                  title: "Deterministic command surface",
                  body: "Terminal commands map to known content and navigation. Unknown commands return a clear error rather than pretending to run a backend job.",
                },
                {
                  icon: ShieldCheck,
                  title: "Honest architecture views",
                  body: "The explorer labels inferred layers and keeps undocumented database, integration, and deployment details as open items.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-line/80 bg-panel/55 p-5"
                  >
                    <Icon className="h-4.5 w-4.5 text-accent-soft" aria-hidden="true" />
                    <h3 className="mt-3 text-sm font-semibold text-white/85">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-muted">
                      {item.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
