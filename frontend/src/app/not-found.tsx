import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-surface absolute inset-0 opacity-50" />
        <div className="glow absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full opacity-40 blur-3xl" />
      </div>

      <div className="page-shell relative z-10 py-20">
        <div className="mx-auto max-w-xl text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-white/[0.035] text-accent-soft">
            <Compass className="h-6 w-6" aria-hidden="true" />
          </span>
          <p className="eyebrow mt-6">404 / Not found</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">
            This page is not part of the build.
          </h1>
          <p className="mt-4 text-base leading-7 text-muted">
            The route you requested does not exist. Head back to the portfolio or
            browse the project archive.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <ButtonLink href="/">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to home
            </ButtonLink>
            <ButtonLink href="/projects" variant="secondary">
              Browse projects
            </ButtonLink>
          </div>
          <p className="mt-8 text-xs text-muted/60">
            Looking for something specific?{" "}
            <Link href="/#contact" className="text-accent-soft hover:underline">
              Start a conversation
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
