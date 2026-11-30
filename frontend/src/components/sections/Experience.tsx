import {
  ArrowUpRight,
  Check,
  CircleAlert,
  Gauge,
  Layers3,
  Plug,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  experience,
  experiencePlaceholder,
} from "@/data/experience";
import type { ExperienceEntry } from "@/types";

const deliverySteps = [
  {
    title: "Scope the smallest coherent version",
    body: "Start with the core flow and the constraints. Define what the first useful release has to do before adding weight.",
  },
  {
    title: "Build the core flow first",
    body: "Get the primary path working end to end — data, application logic, and interface — then refine the edges.",
  },
  {
    title: "Refine the interface and hand over",
    body: "Tighten responsiveness, accessibility, and the details that make the product feel finished and easy to use.",
  },
];

export function Experience({
  standalone = false,
  entries = experience,
}: {
  standalone?: boolean;
  entries?: ExperienceEntry[];
}) {
  return (
    <section
      id="experience"
      aria-label="Experience and delivery approach"
      className="section-pad border-t border-line/60"
    >
      <div className="page-shell recruiter-only">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            {standalone ? null : (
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
            )}

            <Reveal delay={0.08}>
              <div
                className={`rounded-2xl border border-dashed border-line bg-white/[0.02] p-5 ${
                  standalone ? "" : "mt-8"
                }`}
              >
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
              {entries.map((entry, index) => (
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
                      <span
                        className="h-1 w-1 rounded-full bg-line"
                        aria-hidden="true"
                      />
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

        <Reveal delay={0.1}>
          <div className="mt-14 border-t border-line/70 pt-10">
            <div className="max-w-2xl">
              <p className="eyebrow">Engineering practice</p>
              <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
                How the work is engineered.
              </h3>
              <p className="mt-3 text-sm leading-6 text-muted">
                Capability areas applied across the project work, independent of
                any employment claim. The case studies show where each one
                appears.
              </p>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: Layers3,
                  title: "Architecture and data flow",
                  body: "Layered interfaces, explicit application boundaries, and data models shaped around the product flow.",
                },
                {
                  icon: Plug,
                  title: "APIs and integration",
                  body: "Predictable endpoints and contracts, with Django REST Framework or smaller Flask/Node services where they fit.",
                },
                {
                  icon: ShieldCheck,
                  title: "Quality and accessibility",
                  body: "Semantic markup, keyboard paths, reduced-motion handling, and responsive layouts tested across widths.",
                },
                {
                  icon: Gauge,
                  title: "Performance and delivery",
                  body: "Less client JavaScript, measured changes, static generation where possible, and a clean handover.",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-line/80 bg-panel/55 p-5"
                  >
                    <Icon className="h-4.5 w-4.5 text-accent-soft" aria-hidden="true" />
                    <h4 className="mt-3 text-sm font-semibold text-white/85">
                      {item.title}
                    </h4>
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

      <div className="page-shell client-only">
        <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            {standalone ? null : (
              <Reveal>
                <SectionHeading
                  id="delivery-heading"
                  eyebrow="03 / Delivery approach"
                  title={
                    <>
                      How the work{" "}
                      <span className="text-gradient">gets delivered.</span>
                    </>
                  }
                  description="A simple, project-led process: understand the problem, build the core flow, then refine the interface. No inflated timelines or invented metrics."
                />
              </Reveal>
            )}

            <Reveal delay={0.08}>
              <div
                className={`rounded-2xl border border-accent/20 bg-accent/[0.055] p-5 ${
                  standalone ? "" : "mt-8"
                }`}
              >
                <p className="eyebrow text-accent-soft">First conversation</p>
                <ul className="mt-4 space-y-2.5">
                  {[
                    "What the product needs to do, and for whom.",
                    "The constraints: time, stack, and existing work.",
                    "What a useful first release looks like.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-6 text-white/65"
                    >
                      <Check
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-soft"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white transition hover:text-accent-soft"
                >
                  Tell me what you are building
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>

          <ol className="space-y-4">
            {deliverySteps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={0.05 * index}>
                  <article className="rounded-2xl border border-line/80 bg-panel/55 p-5 sm:p-6">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[0.68rem] text-accent-soft">
                        0{index + 1}
                      </span>
                      <h3 className="text-lg font-semibold text-white sm:text-xl">
                        {step.title}
                      </h3>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-muted">
                      {step.body}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
