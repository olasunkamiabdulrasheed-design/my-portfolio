import Image from "next/image";
import Link from "next/link";
import { ArrowUp, Mail, MessageCircle } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { navigation } from "@/data/navigation";
import imageManifest from "@/data/image-manifest.json";
import type { ImageAsset } from "@/types";

const logo = (imageManifest as Record<string, ImageAsset>).logo;

export function Footer() {
  return (
    <footer className="relative border-t border-line/70 bg-ink-soft/60">
      <div className="page-shell">
        <div className="grid gap-12 py-16 lg:grid-cols-[1.4fr_0.7fr_0.8fr_1fr] lg:py-20">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 min-w-0 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white">
                <Image
                  src={logo.src}
                  alt="Eddie Mich original brand mark"
                  width={logo.width}
                  height={logo.height}
                  sizes="48px"
                  className="h-full w-full object-contain"
                />
              </span>
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Eddie Mich
                </p>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                  Full-stack developer
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-muted">
              {profile.shortBio}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {["Django", "Python", "JavaScript", "Tailwind CSS"].map((tag) => (
                <Badge key={tag} variant="muted">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <p className="eyebrow">Navigate</p>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-white/55 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Work</p>
            <ul className="mt-5 space-y-3">
              <li>
                <Link
                  href="/projects"
                  className="text-sm text-white/55 transition hover:text-white"
                >
                  All projects
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/fashion-design-website"
                  className="text-sm text-white/55 transition hover:text-white"
                >
                  Fashion design
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/logistics-website"
                  className="text-sm text-white/55 transition hover:text-white"
                >
                  Logistics platform
                </Link>
              </li>
              <li>
                <Link
                  href="/projects/ecommerce-platform"
                  className="text-sm text-white/55 transition hover:text-white"
                >
                  E-commerce platform
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Connect</p>
            <div className="mt-5 space-y-3">
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-2.5 text-sm text-white/55 transition hover:text-white"
              >
                <Mail className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phoneHref}`}
                className="flex items-center gap-2.5 text-sm text-white/55 transition hover:text-white"
              >
                <MessageCircle
                  className="h-4 w-4 text-accent-soft"
                  aria-hidden="true"
                />
                {profile.phoneDisplay}
              </a>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm text-white/55 transition hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {profile.socials.map((social) => {
                const Icon = social.label === "GitHub" ? GithubIcon : LinkedinIcon;
                if (!social.href) {
                  return (
                    <span
                      key={social.label}
                      role="img"
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted/60"
                      title={social.note}
                      aria-label={`${social.label}: ${social.note}`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                  );
                }
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-white/55 transition hover:border-accent/50 hover:text-white"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <p className="mt-3 text-[0.68rem] leading-5 text-muted/70">
              Social profile URLs were not provided in the source portfolio.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-line/70 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted/70">
            © 2026 Eddie Mich. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted/70">
            <span>Built with Next.js, React, TypeScript and Tailwind CSS.</span>
            <Link
              href="#top"
              className="inline-flex items-center gap-1.5 text-white/55 transition hover:text-white"
            >
              Back to top
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
