"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ModeToggle } from "@/components/layout/ModeToggle";
import { ButtonLink } from "@/components/ui/Button";
import { navigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback((returnFocus = false) => {
    setOpen(false);
    if (returnFocus) {
      window.requestAnimationFrame(() => menuButtonRef.current?.focus());
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu(true);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    const focusTimer = window.setTimeout(() => firstLinkRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [open, closeMenu]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-line/70 bg-ink/82 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="page-shell flex h-[4.5rem] items-center justify-between gap-4 sm:h-20">
        <Link
          href="/"
          className="group flex items-center gap-3 rounded-full"
          aria-label="EM, Eddie Mich — home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] font-display text-[0.72rem] font-bold tracking-[-0.06em] text-white transition-colors group-hover:border-accent/40">
            <span className="absolute inset-0 bg-gradient-to-br from-accent/25 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            <span className="relative">EM</span>
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-semibold tracking-[-0.02em] text-white">
              Eddie Mich
            </span>
            <span className="mt-1 font-mono text-[0.55rem] uppercase tracking-[0.18em] text-muted">
              Full-stack developer
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => {
            const active =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm transition-colors hover:bg-white/[0.05] hover:text-white",
                  active
                    ? "bg-white/[0.06] text-white"
                    : "text-white/60",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <ModeToggle className="hidden sm:inline-flex" />
          <ButtonLink
            href="/contact"
            size="sm"
            className="hidden md:inline-flex"
          >
            Start a project
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((current) => !current)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white/[0.035] text-white/75 transition hover:border-white/25 hover:text-white xl:hidden"
          >
            {open ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div
          className="menu-overlay fixed inset-0 top-[4.5rem] z-40 bg-ink/70 backdrop-blur-md sm:top-20 xl:hidden"
          onClick={() => closeMenu(true)}
        >
          <nav
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="menu-panel mx-4 mt-3 overflow-hidden rounded-3xl border border-line bg-panel/95 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key !== "Tab") return;

              const focusable = Array.from(
                event.currentTarget.querySelectorAll<HTMLElement>(
                  'a[href], button:not([disabled])',
                ),
              );
              if (focusable.length === 0) return;

              const first = focusable[0];
              const last = focusable[focusable.length - 1];

              if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
              } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first.focus();
              }
            }}
          >
              <div className="flex flex-col p-3">
                {navigation.map((item, index) => {
                  const active =
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      ref={index === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3.5 text-lg transition hover:bg-white/[0.05] hover:text-white",
                        active ? "bg-white/[0.05] text-white" : "text-white/75",
                      )}
                    >
                      {item.label}
                      <span className="font-mono text-[0.6rem] text-muted">
                        0{index + 1}
                      </span>
                    </Link>
                  );
                })}
              </div>
            <div className="flex items-center justify-between gap-3 border-t border-line/70 p-4">
              <ModeToggle />
              <ButtonLink href="/contact" size="sm" onClick={() => setOpen(false)}>
                Start a project
              </ButtonLink>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
