import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  description: string;
  breadcrumb?: {
    label: string;
    href: string;
  };
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb = { label: "Home", href: "/" },
  children,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-32">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="grid-surface absolute inset-0 opacity-55" />
        <div className="glow absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full opacity-45 blur-3xl" />
      </div>

      <div className="page-shell relative z-10">
        <Reveal>
          <Link
            href={breadcrumb.href}
            className="group inline-flex items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted transition hover:text-white"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            {breadcrumb.label}
          </Link>

          <p className="eyebrow mt-9">{eyebrow}</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[0.94] text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {description}
          </p>
        </Reveal>

        {children ? <Reveal delay={0.08}>{children}</Reveal> : null}
      </div>
    </section>
  );
}
