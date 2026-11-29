import { Check, CircleAlert } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  experience,
  experiencePlaceholder,
} from "@/data/experience";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-pad border-t border-line/60"
    >
      <div className="page-shell grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading
              id="experience-heading"
              eyebrow="03 / Engineering experience"
              title={
                <>
                  A project-led{" "}
                  <span className="text-gradient">engineering record.</span>
                </>
              }
              description="The source portfolio did not include an employment timeline, so this section separates verified project work from information still needed."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-8 rounded-2xl border border-dashed border-line bg-white/[0.02] p-5">
              <div className="flex items-center gap-2 text-accent-soft">
                <CircleAlert className="h-4 w-4" aria-hidden="true" />
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em]">
                  Profile note
                </p>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">
                {experiencePlaceholder}
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative">
          <div
            className="absolute bottom-2 left-[0.52rem] top-2 w-px bg-line/80"
            aria-hidden="true"
          />

          <div className="space-y-7">
            {experience.map((entry, index) => (
              <Reveal key={`${entry.period}-${entry.role}`} delay={0.04 * index}>
                <article className="relative pl-8">
                  <span
                    className="absolute left-0 top-1.5 flex h-[1.05rem] w-[1.05rem] items-center justify-center rounded-full border border-accent/40 bg-ink"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </span>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-accent-soft">
                      {entry.period}
                    </p>
                    <span className="h-1 w-1 rounded-full bg-line" aria-hidden="true" />
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                      {entry.org}
                    </p>
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-white sm:text-2xl">
                    {entry.role}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
                    {entry.summary}
                  </p>

                  <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                    {entry.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 rounded-xl border border-line/70 bg-white/[0.02] px-3 py-2.5 text-xs leading-5 text-white/60"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-soft"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <p className="mt-3 text-[0.68rem] leading-5 text-muted/60">
                    {entry.note}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
