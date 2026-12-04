import type { Metadata } from "next";
import { SafeImage } from "@/components/ui/SafeImage";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CircleAlert,
  Info,
} from "lucide-react";
import { ArchitectureMap } from "@/components/projects/ArchitectureMap";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getProjectBySlug, getProjects } from "@/lib/content";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — Eddie Mich`,
      description: project.summary,
      images: [{ url: project.image.src, alt: `${project.title} screenshot` }],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getProjects();
  const currentIndex = allProjects.findIndex((item) => item.slug === project.slug);
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  return (
    <article>
      <section className="relative overflow-hidden pb-12 pt-28 sm:pt-32">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="grid-surface absolute inset-0 opacity-50" />
          <div className="glow absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full opacity-45 blur-3xl" />
        </div>

        <div className="page-shell relative z-10">
          <Reveal>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5" aria-hidden="true" />
              All projects
            </Link>
          </Reveal>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-16">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="accent">{project.order}</Badge>
                <Badge>{project.category}</Badge>
              </div>
              <h1 className="mt-6 max-w-3xl text-5xl font-semibold leading-[0.92] text-white sm:text-6xl lg:text-7xl">
                {project.title}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
                {project.summary}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                <div className="rounded-2xl border border-line/80 bg-white/[0.02] px-4 py-3">
                  <dt className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                    Reported stack
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="muted">
                        {tag}
                      </Badge>
                    ))}
                  </dd>
                </div>
                <div className="rounded-2xl border border-line/80 bg-white/[0.02] px-4 py-3">
                  <dt className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-muted">
                    Project links
                  </dt>
                  <dd className="mt-2 space-y-1.5 text-sm text-white/55">
                    {project.links.live ? (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-accent-soft transition hover:text-white"
                      >
                        Live deployment
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p>Live URL: needs your input.</p>
                    )}
                    {project.links.repo ? (
                      <a
                        href={project.links.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-accent-soft transition hover:text-white"
                      >
                        GitHub repository
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p>Repository URL: needs your input.</p>
                    )}
                    {project.links.extra.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-accent-soft transition hover:text-white"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pb-4" aria-label="Project screenshot">
        <div className="page-shell">
          <Reveal>
            <div className="relative aspect-[16/9] overflow-hidden rounded-[1.6rem] border border-line/80 bg-panel-2">
              <SafeImage
                src={project.image.src}
                fallbackSrc="/images/projects/portfolio.webp"
                alt={`${project.title} project screenshot from the source portfolio`}
                fill
                priority
                sizes="(min-width: 1280px) 1200px, 100vw"
                placeholder="blur"
                blurDataURL={project.image.blurDataURL}
                className="object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07080b]/45 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </Reveal>
          <p className="mt-3 text-[0.68rem] leading-5 text-muted/60">
            Screenshot preserved from the original portfolio. It shows the
            interface as captured, not a live deployment.
          </p>
        </div>
      </section>

      <section className="section-pad" aria-label="Case study">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="eyebrow">Case study / Overview</p>
              <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-4xl">
                What this project is.
              </h2>
              <p className="mt-4 text-sm leading-6 text-muted">
                Written from the summary and screenshot in the source portfolio.
                Anything that was not documented is marked as an open item.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-7 rounded-2xl border border-dashed border-amber-300/25 bg-amber-300/[0.035] p-4">
                <div className="flex items-center gap-2 text-amber-200/90">
                  <CircleAlert className="h-4 w-4" aria-hidden="true" />
                  <p className="font-mono text-[0.56rem] uppercase tracking-[0.16em]">
                    Evidence note
                  </p>
                </div>
                <p className="mt-2.5 text-xs leading-5 text-amber-100/55">
                  {project.evidenceNote}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="mt-6 flex flex-wrap gap-2">
                <ButtonLink href="/contact" size="sm">
                  Discuss similar work
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/work" variant="secondary" size="sm">
                  More projects
                </ButtonLink>
              </div>
            </Reveal>
          </div>

          <div className="space-y-5">
            <Reveal>
              <div className="panel rounded-[1.6rem] p-6 sm:p-8">
                <p className="text-lg leading-8 text-white/78 sm:text-xl sm:leading-9">
                  {project.description}
                </p>
              </div>
            </Reveal>

            <Reveal>
              <div className="rounded-2xl border border-line/80 bg-panel/55 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="eyebrow">Stack / per project</p>
                  <span className="rounded-full border border-line bg-white/[0.03] px-2.5 py-1 font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted">
                    {project.status}
                  </span>
                </div>
                <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    ["Frontend", project.stack.frontend],
                    ["Backend", project.stack.backend],
                    ["Database", project.stack.database],
                    ["Integrations", project.stack.integrations],
                  ].map(([label, items]) => (
                    <div key={label as string}>
                      <dt className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted">
                        {label as string}
                      </dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {(items as string[]).length > 0 ? (
                          (items as string[]).map((item) => (
                            <Badge key={item} variant="muted">
                              {item}
                            </Badge>
                          ))
                        ) : (
                          <span className="text-xs text-muted/60">
                            None documented
                          </span>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-5 border-t border-line/70 pt-4">
                  <p className="font-mono text-[0.54rem] uppercase tracking-[0.14em] text-muted">
                    My role
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/62">
                    {project.role}
                  </p>
                </div>
              </div>
            </Reveal>

            <div className="grid gap-3 sm:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-2xl border border-line/80 bg-panel/55 p-5">
                  <p className="eyebrow">Reported scope</p>
                  <ul className="mt-4 space-y-2.5">
                    {project.scope.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-white/65"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={0.06}>
                <div className="h-full rounded-2xl border border-line/80 bg-panel/55 p-5">
                  <p className="eyebrow">Engineering signals</p>
                  <ul className="mt-4 space-y-2.5">
                    {project.signals.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-6 text-white/65"
                      >
                        <span
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.1}>
              <ArchitectureMap project={project} />
            </Reveal>

            <Reveal delay={0.12}>
              <div className="flex items-start gap-3 rounded-2xl border border-line/70 bg-white/[0.015] p-4">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                <p className="text-xs leading-5 text-muted">
                  The architecture map is inferred from the technology tags
                  reported in the source portfolio. It is not a verified
                  deployment topology, repository structure, or implementation
                  diagram.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 py-16 sm:py-20" aria-label="Project inquiry">
        <div className="page-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Next step</p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold leading-tight text-white sm:text-4xl">
              Building something in this shape?
            </h2>
            <p className="mt-4 max-w-md text-sm leading-6 text-muted">
              Send the context and I will reply with questions and a useful next
              step. This form prepares an email draft in Phase 1.
            </p>
          </div>
          <div className="rounded-[1.6rem] border border-line/80 bg-panel/65 p-5 sm:p-7">
            <InquiryForm defaultProject={project.title} compact />
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 py-10" aria-label="Project navigation">
        <div className="page-shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/work"
            className="group inline-flex items-center gap-2 text-sm text-white/55 transition hover:text-white"
          >
            <ArrowLeft className="h-4 w-4 transition group-hover:-translate-x-0.5" aria-hidden="true" />
            All projects
          </Link>

          {nextProject ? (
            <Link
              href={`/work/${nextProject.slug}`}
              className="group inline-flex items-center gap-3 rounded-full border border-line bg-white/[0.025] px-4 py-2.5 transition hover:border-white/20 hover:bg-white/[0.05]"
            >
              <span className="text-left">
                <span className="block font-mono text-[0.52rem] uppercase tracking-[0.16em] text-muted">
                  Next project
                </span>
                <span className="mt-0.5 block text-sm font-medium text-white/80">
                  {nextProject.title}
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-white"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>
      </section>
    </article>
  );
}
