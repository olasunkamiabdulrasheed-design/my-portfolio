import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { profile } from "@/data/profile";

export function ContactCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-cta-heading"
      className="section-pad border-t border-line/60"
    >
      <div className="page-shell">
        <div className="relative overflow-hidden rounded-[1.8rem] border border-line/80 bg-panel/55 p-6 sm:p-10">
          <div
            className="glow pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-35 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <Reveal>
              <p className="eyebrow">06 / Contact</p>
              <h2
                id="contact-cta-heading"
                className="mt-4 max-w-2xl text-4xl font-semibold leading-[0.98] text-white sm:text-5xl"
              >
                Building something that needs{" "}
                <span className="text-gradient">real engineering?</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-muted">
                Share the problem, the constraints, and what success looks like.
                I&apos;ll reply with questions and a useful next step.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex flex-wrap items-center gap-3">
                <ButtonLink href="/contact">
                  Start a conversation
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                >
                  <Mail className="h-4 w-4 text-accent-soft" aria-hidden="true" />
                  Email
                </a>
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-white/60 transition hover:text-white"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-300"
                    aria-hidden="true"
                  />
                  WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
