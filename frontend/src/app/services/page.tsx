import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { serviceGroups } from "@/data/skills";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
  description:
    "Product types Eddie Mich can help build: commerce storefronts, operational dashboards, booking sites, and portfolio or brand sites.",
};

const process = [
  {
    title: "Scope the problem",
    body: "Clarify the users, the core flow, and the constraints before choosing the stack.",
  },
  {
    title: "Build the core flow",
    body: "Ship the primary path end to end, then refine the interface and edge cases.",
  },
  {
    title: "Hand over cleanly",
    body: "Tighten responsiveness, accessibility, and documentation so the work is maintainable.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services / Product work"
        title={
          <>
            What I can help you{" "}
            <span className="text-gradient">build.</span>
          </>
        }
        description="Four product shapes represented in the work archive. Each service maps to real project experience; no pricing, timelines, or outcomes are invented."
      >
        <div className="mt-8">
          <ButtonLink href="/contact">
            Discuss your project
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </PageHero>

      <section className="pb-16 sm:pb-20" aria-label="Service offerings">
        <div className="page-shell grid gap-3 md:grid-cols-2">
          {serviceGroups.map((service, index) => (
            <Reveal key={service.id} delay={0.04 * index}>
              <article className="h-full rounded-2xl border border-line/80 bg-panel/55 p-6">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  0{index + 1} / Service
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-white">
                  {service.label}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {service.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {service.items.map((item) => (
                    <Badge key={item} variant="muted">
                      {item}
                    </Badge>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="border-t border-line/60 py-16 sm:py-20"
        aria-labelledby="process-heading"
      >
        <div className="page-shell grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">How it works</p>
            <h2
              id="process-heading"
              className="mt-3 text-3xl font-semibold text-white sm:text-4xl"
            >
              A small, legible delivery process.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted">
              The same approach used across the projects in the archive: define
              the smallest coherent version, build the core flow, then refine.
            </p>
          </Reveal>

          <ol className="space-y-3">
            {process.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={0.05 * index}>
                  <div className="flex items-start gap-4 rounded-2xl border border-line/80 bg-white/[0.02] p-5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-mono text-[0.62rem] text-accent-soft">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-muted">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="border-t border-line/60 py-16 sm:py-20"
        aria-labelledby="standards-heading"
      >
        <div className="page-shell">
          <Reveal>
            <p className="eyebrow">Engineering standards</p>
            <h2
              id="standards-heading"
              className="mt-3 max-w-2xl text-3xl font-semibold text-white sm:text-4xl"
            >
              The parts that should not depend on the stack.
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              [
                "Architecture",
                "Boundaries and data flow are decided before the interface is polished.",
              ],
              [
                "Contracts",
                "API shapes and content types stay predictable so the frontend can evolve safely.",
              ],
              [
                "Accessibility",
                "Semantic markup, keyboard paths, focus handling, and reduced motion are built in.",
              ],
              [
                "Maintainability",
                "Readable components, centralized data, and clear handover notes over clever abstractions.",
              ],
            ].map(([title, body], index) => (
              <Reveal key={title} delay={0.04 * index}>
                <div className="h-full rounded-2xl border border-line/80 bg-white/[0.02] p-5">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-accent-soft">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-sm font-semibold text-white/85">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        className="border-t border-line/60 py-16 sm:py-20"
        aria-labelledby="services-cta-heading"
      >
        <div className="page-shell grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h2
              id="services-cta-heading"
              className="text-3xl font-semibold text-white sm:text-4xl"
            >
              Tell me what you are building.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted">
              Share the problem, the users, and the constraints. I&apos;ll reply
              with questions and a useful next step.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {[
                "No invented timelines or metrics.",
                "Stack chosen for the project, not a template.",
                "Frontend-only inquiry in Phase 1.",
                "Clear handover and documentation.",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-white/60"
                >
                  <Check
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-soft"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <ButtonLink href="/contact" size="lg">
            Start a conversation
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
