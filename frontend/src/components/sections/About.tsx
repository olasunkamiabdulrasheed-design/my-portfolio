import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import imageManifest from "@/data/image-manifest.json";
import type { ImageAsset } from "@/types";

const logo = (imageManifest as Record<string, ImageAsset>).logo;

export function About({
  location = profile.location,
  bio = [...profile.bio],
}: {
  location?: string;
  bio?: string[];
}) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-pad border-t border-line/60"
    >
      <div className="page-shell grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <SectionHeading
              id="about-heading"
              eyebrow="01 / About"
              title={
                <>
                  A developer with a{" "}
                  <span className="text-gradient">product eye.</span>
                </>
              }
              description="I care about the space where interface, application logic, and product intent meet."
            />
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mt-9 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-line/80 bg-white/[0.025] p-4">
                <p className="eyebrow">Based</p>
                <p className="mt-2 text-sm font-medium text-white/80">{location}</p>
              </div>
              <div className="rounded-2xl border border-line/80 bg-white/[0.025] p-4">
                <p className="eyebrow">Focus</p>
                <p className="mt-2 text-sm font-medium text-white/80">Full-stack</p>
              </div>
              <div className="rounded-2xl border border-line/80 bg-white/[0.025] p-4">
                <p className="eyebrow">Interface</p>
                <p className="mt-2 text-sm font-medium text-white/80">React / Tailwind</p>
              </div>
              <div className="rounded-2xl border border-line/80 bg-white/[0.025] p-4">
                <p className="eyebrow">Application</p>
                <p className="mt-2 text-sm font-medium text-white/80">Django / DRF</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <Link
              href="/contact"
              className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-white/65 transition hover:text-white"
            >
              Start a conversation
              <ArrowUpRight
                className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="space-y-5">
          <Reveal>
            <div className="panel rounded-[1.6rem] p-6 sm:p-8">
              <p className="text-lg leading-8 text-white/78 sm:text-xl sm:leading-9">
                {bio[0]}
              </p>
              <p className="mt-4 text-base leading-7 text-muted">
                {bio[1]}
              </p>

              <blockquote className="mt-7 border-l border-accent/50 pl-5">
                <p className="font-display text-xl leading-8 text-white/85">
                  “{profile.quote}”
                </p>
                <footer className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                  — Eddie Mich
                </footer>
              </blockquote>
            </div>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-3">
            {profile.principles.map((principle, index) => (
              <Reveal key={principle.title} delay={0.05 * index}>
                <div className="h-full rounded-2xl border border-line/80 bg-panel/55 p-4 transition-colors hover:border-white/20">
                  <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-accent-soft">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 text-sm font-semibold text-white/85">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-muted">{principle.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="rounded-2xl border border-line/80 bg-panel/55 p-5 sm:p-6">
              <p className="eyebrow">Engineering practice</p>
              <div className="mt-4 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                {[
                  {
                    title: "System design",
                    body: "Model the data and the core flow before choosing components. Keep boundaries explicit and the first version small enough to reason about.",
                  },
                  {
                    title: "API and integration",
                    body: "Design request and response contracts that are predictable, typed where possible, and easy to replace when the backend changes.",
                  },
                  {
                    title: "Quality and accessibility",
                    body: "Keyboard paths, semantic markup, reduced motion, and responsive behavior are part of the build, not a final cleanup pass.",
                  },
                  {
                    title: "Performance and delivery",
                    body: "Measure before optimizing, remove unnecessary client work, and ship the smallest useful version before adding weight.",
                  },
                ].map((item) => (
                  <div key={item.title}>
                    <h3 className="text-sm font-semibold text-white/85">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-5 text-muted">
                      {item.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div className="flex flex-col gap-4 rounded-2xl border border-line/80 bg-white/[0.02] p-4 sm:flex-row sm:items-center">
              <span className="flex h-14 w-14 min-w-0 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.05] p-2">
                <Image
                  src={logo.src}
                  alt="Eddie Mich original brand mark"
                  width={logo.width}
                  height={logo.height}
                  sizes="56px"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  Original brand mark
                </p>
                <p className="mt-1 text-sm leading-6 text-white/60">
                  Preserved from the first portfolio build and carried into the new
                  system as a reference artifact.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
