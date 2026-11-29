# REVIEW 001 — Frontend Review Charter & Baseline

**Role:** independent technical reviewer (not implementer)
**Scope:** Phase 1 — complete frontend rebuild
**Baseline audited:** `eb7cd4c` (`main`), 2026-11-29
**Reviewer constraint:** read-only on implementation; findings go to OpenCode/owner, not direct edits.

---

## 1. Where the project stands

This checkout still contains **only the legacy static prototype**:

- `src/index.html` — 496-line monolith (markup + inline CSS + inline JS)
- `src/input.css`, `src/output.css` — Tailwind CLI setup whose output is not linked
- `src/img/*` — seven unoptimized images (~6.5 MB)
- `package.json` — only a Tailwind watch script; no React/Next/Vite/TypeScript
- `docs/AUDIT-001.md` — full repository audit
- `node_modules/` — still tracked; no `.gitignore`

No `frontend/`, no React/TypeScript code, no Phase 1 implementation has landed in this
working tree yet. Review will begin against the first committed Phase 1 branch/worktree.

---

## 2. Requirements understood from AUDIT-001

**Product:** personal software-engineering portfolio for Eddie Mich.

**Narrative:** Hero → About → Skills → Projects → Contact → Footer.

**Direction from `AUDIT-001` (describes the prior build + recommendation — not the agreed stack contract):**
- Componentized rebuild — not an incremental refactor of `src/index.html`.
- Audit recommended React + TypeScript + Tailwind / Next.js App Router on Vercel.
- **Actual Phase 1 stack is set by OpenCode/owner and will be confirmed before review.**
- Django/DRF + PostgreSQL API is Phase 3+, **not** part of Phase 1.
- Keep `static-v1` content/assets as reference until parity is verified.
- API-driven content is later; Phase 1 must ship a complete, static, never-blank frontend
  with a content layer structured so it can be swapped to the API without a rewrite.

**Design language to preserve/upgrade:**
- Indigo → purple gradient accent; white / gray-50 surfaces; dark footer.
- Inter typography (must actually load — the old Google Fonts URL returns HTTP 400).
- Rounded cards, soft shadows, generous whitespace, restrained reveal/hover motion.
- Premium means: hierarchy, consistency, real project evidence, speed — not more effects.

**Known legacy defects that must not survive the rebuild:**
dead `#contact`, permanently hidden mobile menu, invalid font URL, CDN Tailwind,
broken `href="#"` links, empty project alt text, unoptimized images, stale CSS,
missing `<main>`/skip link/focus states, no metadata/OG/favicon.

---

## 3. Review rubric (ordered by severity)

### P0 — Blocks approval
- Primary journeys work: navigation, mobile menu, project browsing, contact CTA.
- No placeholder/dead links; no console errors; no hydration errors.
- Every route/section target exists; fixed-header anchor offset handled.
- Production build succeeds; `npm run build` output is deployable.
- No CDN Tailwind in production; single styling source of truth.
- Images optimized (WebP/AVIF, dimensions, lazy/priority) and hero LCP acceptable.
- Contact path is honest: either a working form (if in scope) or a real mailto/contact
  section — never a dead link or a form that silently fails.

### P1 — High
- Architecture: clear `app/` + `components/{layout,sections,ui}` + `lib/` + `types/`;
  server components by default; `"use client"` only where interaction requires it.
- Design tokens centralized (colors, type scale, spacing, radii, shadows) — no magic values.
- Typography: self-hosted/subset Inter via `next/font`, correct scale, ≤75ch measure,
  tabular numbers where relevant, no broken fallback.
- Responsive: 320–1920 px, no horizontal scroll, touch targets ≥44 px, fluid headings,
  intentional layout shifts at breakpoints (not just stacking).
- Motion: `prefers-reduced-motion` respected; transforms/opacity only; no animated LCP;
  no AOS dependency.
- Accessibility: WCAG 2.2 AA — landmarks, skip link, single `h1`, logical heading order,
  `aria-expanded`/`aria-controls` + Escape/focus return on mobile nav, visible
  `focus-visible`, labelled links/buttons, meaningful alt text, 4.5:1 body contrast,
  form labels/errors if a form exists.
- Performance: Lighthouse mobile ≥90 performance/a11y/SEO, LCP <2.5 s, CLS <0.1,
  INP <200 ms, no unnecessary client JS, image `sizes`/`srcset` correct.
- SEO/social: title/description/canonical, OG + Twitter image, JSON-LD `Person`,
  favicon set, `robots.txt`, `sitemap.xml`.
- Code quality: TS strict, no `any` escapes, no dead/commented-out blocks, consistent
  naming, no unused deps, ESLint/Prettier clean, small focused components.

### P2 — Medium
- Content accuracy: “Javascripts”, copyright year, “6+ Projects”, tag taxonomy,
  E.164 phone, real project/live/repo URLs or honest “case study” treatment.
- Contact details: confirm current; `rel="noopener noreferrer"` on external links.
- States: loading/error/empty scaffolding ready for the future API; static fallback.
- 404 page; `theme-color`; print/no-JS sanity.
- Docs: README with run/build/deploy; `.gitignore`; untrack `node_modules`.

### P3 — Polish
- Micro-interaction timing/easing consistency, hover/focus parity, active nav state,
  scroll progress, subtle depth, dark-mode decision (only if specced), copy tone.

---

## 4. Review method per implementation drop

1. `git diff` / file inventory — confirm scope and no stray files.
2. Read architecture first, then components, then styles/tokens.
3. Build + typecheck + lint locally; capture console/hydration errors.
4. Render at 320 / 390 / 768 / 1024 / 1440 / 1920; check overflow, spacing, hierarchy.
5. Keyboard-only pass + focus order; mobile-nav Escape/focus return.
6. Reduced-motion pass; check LCP element, CLS sources, image payloads.
7. Lighthouse (mobile + desktop) and metadata/OG/robots/sitemap checks.
8. Report findings as P0/P1/P2/P3 with file:line evidence and a concrete fix.
   Approve only when no P0/P1 remain.

---

## 5. Pre-implementation recommendations to OpenCode

1. Land Phase 1 in `frontend/`; do not touch/delete `src/` (legacy reference).
2. Add `.gitignore` and untrack `node_modules` in a separate commit.
3. Freeze the stack in writing before coding (Next.js vs Vite, motion library or CSS,
   icon library) so review has a contract.
4. Define tokens before sections: color, type scale, spacing, radius, shadow, motion.
5. Build the static content layer (`lib/content.ts` + `types/`) first; no hardcoded copy
   inside JSX. This is what makes the Phase 4 API swap cheap.
6. Use `next/font` for Inter and local optimized image derivatives; never hotlink the
   Pexels hero or ship the 1.8 MB screenshots.
7. Treat the mobile nav and contact CTA as acceptance-critical; test them first.
8. Provide a short “what changed / how to run / known gaps” note with each drop.
