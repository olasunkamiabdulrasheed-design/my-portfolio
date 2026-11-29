# TASK 001 — Complete Repository Audit

**Project:** Eddie Mich — Personal Portfolio  
**Repository:** `C:\Users\olasu\Desktop\my-portfolio`  
**Remote:** `https://github.com/olasunkamiabdulrasheed-design/my-portfolio.git`  
**Branch:** `main`  
**Commit audited:** `eb7cd4c` — *Fixed image paths - removed src/ from path*  
**Audit date:** 2026-11-29  
**Working tree at audit time:** clean; `main` is level with `origin/main` (`0` ahead, `0` behind)  
**Audit type:** full static repository inspection plus targeted HTTP availability checks  
**Implementation status:** audit only — no files deleted, rewritten, installed, initialized, committed, pushed, or branch-changed

---

## 1. Executive summary

This repository is **not currently a React/TypeScript/Django/PostgreSQL application**. It is a single-page, static HTML portfolio prototype:

- One 496-line `src/index.html` file containing markup, inline CSS, and inline JavaScript.
- Tailwind CSS loaded at runtime from `https://cdn.tailwindcss.com`.
- A local Tailwind CLI setup (`tailwindcss` + `@tailwindcss/cli` v4.3.0) that generates `src/output.css`, but **the generated stylesheet is not linked from the page**.
- Seven local images totaling about **6.5 MB**, plus one hotlinked Pexels hero image.
- No React, TypeScript, Vite/Next.js, Django, DRF, PostgreSQL, API, database, form backend, tests, linting, CI, README, `.gitignore`, or deployment configuration.
- `node_modules/` is committed to Git: **465 tracked dependency files**.
- The current page has several user-facing defects, including a **dead `#contact` target**, a **mobile menu that is permanently hidden by CSS**, an **invalid Google Fonts URL**, and **placeholder links that trigger a JavaScript exception**.

The good news is that the project is small and its content/assets are reusable. The correct migration strategy is a **rebuild of the frontend as components**, not an incremental conversion of the existing 496-line HTML file. The existing page should be preserved as a reference/legacy snapshot while a new React frontend and Django API are built alongside it.

### 1.1 Highest-priority findings

| # | Severity | Finding | Evidence |
|---|---|---|---|
| 1 | **P0** | No `#contact` section exists, although five links point to it | Sections are only `home`, `about`, `skills`, `projects` (`src/index.html:88,146,176,197`); `#contact` links at `src/index.html:64,82,117,369,437` |
| 2 | **P0** | Mobile navigation can never open at widths ≤ 768px | `#mobileNavMenu { display: none; }` inside a `max-width: 768px` media query (`src/index.html:488-490`) overrides the `hidden` toggle |
| 3 | **P0** | Google Fonts request is invalid; Inter does not load | The exact URL returns HTTP **400**; a control Inter URL returns **200** (verified 2026-11-29) |
| 4 | **P0** | Tailwind is used from the production-unsuitable CDN while the local build output is unused | CDN script at `src/index.html:8`; no `output.css`/`input.css` link anywhere; `src/output.css` exists but is unreferenced |
| 5 | **P0** | No root `index.html`, no server/build script, and no deployment config | Repository contains only `src/index.html`; `package.json` has only a CSS watch script; no `vercel.json`, `render.yaml`, `netlify.toml`, or CI |
| 6 | **P1** | `node_modules/` is tracked and there is no `.gitignore` | `git ls-files` reports 465 files under `node_modules/`; no `.gitignore` exists |
| 7 | **P1** | Invalid HTML: two extra `</a>` closing tags | 33 `<a>` opens vs 35 `</a>` closes; stray tags at `src/index.html:119-121` |
| 8 | **P1** | Clicking any `href="#"` link throws a DOM exception | Smooth-scroll handler calls `document.querySelector('#')` (`src/index.html:478`), which is an invalid selector |
| 9 | **P1** | Multiple placeholder/dead links | Footer project links (`380-384`), GitHub/Twitter (`418,421`), Privacy/Terms (`435-436`) |
| 10 | **P1** | Images are oversized, unoptimized, and lack dimensions/lazy loading/descriptive alt text | Six screenshots total ~5.7 MB; largest 1.8 MB; all six project `<img>` tags use `alt=""` |
| 11 | **P1** | Committed `output.css` is stale relative to the HTML | It is missing `.col-span-2` and `.md:col-span-1`, both used in the footer (`src/index.html:341,389`) |
| 12 | **P1** | No contact form, API, database, or backend exists | No `<form>`, no server code, no Python files, no DB configuration |
| 13 | **P2** | Accessibility gaps: no skip link, no `aria-expanded`/`aria-controls` on the menu button, icon-only links lack accessible names, empty project alts | `src/index.html:69-71,411-424`, project images |
| 14 | **P2** | SEO gaps: no meta description, Open Graph, Twitter card, canonical, JSON-LD, favicon, `robots.txt`, or sitemap | Only `<title>` and viewport metadata at `src/index.html:5-6` |
| 15 | **P2** | Brand asset `logo.png` (1024×1024, 825 KB) is unused; no favicon | No reference to `logo.png`; no favicon file |
| 16 | **P2** | Content claims and copy need validation | “Django Expert”, “6+ Projects”, “Javascripts” typo (`src/index.html:158-159,281`), 2025 copyright (`432`) |
| 17 | **P2** | No tests, linting, formatting, type checking, or CI | Only a failing stub `test` script (`package.json:7`) |
| 18 | **P2** | Repository metadata/process is incomplete | No README, LICENSE, tags, CI, or meaningful commit history; package name typo `eddie-potfolio` |

### 1.2 Bottom line

The current codebase is a **presentation prototype**, not a maintainable application. Its value is in the **content, screenshots, brand direction, and section structure**. Its HTML/CSS/JS implementation should be treated as a reference and replaced, while all original files and assets are preserved.

---

## 2. Scope, method, and limitations

### 2.1 What was inspected

- Entire working tree, excluding `.git` internals and `node_modules` contents (but including the fact that `node_modules` is tracked).
- `package.json`, `package-lock.json`.
- `src/index.html`, `src/input.css`, `src/output.css`.
- All seven local images (dimensions, file sizes, visual content).
- Git status, branch, remotes, commit history, tracked files, local Git config, tags, upstream divergence, and repository size.
- External URLs referenced by the page (HTTP status checks).
- Presence/absence of common project files: README, LICENSE, `.gitignore`, `.gitattributes`, CI, deployment configs, tests, backend files, environment examples.

### 2.2 What was not done

- No browser-based visual regression or Lighthouse run.
- No live deployment URL was provided, so production hosting cannot be verified.
- No package installation, scaffolding, file deletion, file rewrite, branch change, commit, or push.
- No owner interview; business/project claims could not be independently verified.
- No accessibility audit with axe/Pa11y, no cross-browser testing, no performance trace.
- No vulnerability scan of dependencies.

### 2.3 Evidence conventions

- `src/index.html:NN` refers to the line numbers in the audited file.
- “Verified” means directly observed in the repository or via a reproducible command/HTTP check.
- “Likely” or “risk” means inferred from code/config but not exercised in a browser or live environment.

---

## 3. Git and repository state

### 3.1 Current state

| Item | Value |
|---|---|
| Current branch | `main` |
| Upstream | `origin/main` |
| Ahead/behind | `0 / 0` |
| Working tree | Clean |
| Remote | `https://github.com/olasunkamiabdulrasheed-design/my-portfolio.git` |
| Fetch/push remote | Same HTTPS URL |
| Tags | None |
| Local branch config | `branch.main.remote=origin`, `branch.main.merge=refs/heads/main` |
| Git user identity | No repository-local `user.name` / `user.email` configured (inherits global config) |
| `.gitignore` | **Missing** |
| `.gitattributes` | **Missing** |
| CI/CD | **Missing** |
| Deployment config | **Missing** |
| README / LICENSE | **Missing** |
| Tracked files outside `node_modules` | 12 |
| Tracked files inside `node_modules` | **465** |
| `.git` pack size | 12.41 MiB |
| `node_modules` on disk | 17.8 MB |

### 3.2 Commit history

All five commits are from the same author on 2026-05-22:

| Commit | Message | Note |
|---|---|---|
| `a7bb367` | `Portfolio website` | Initial commit; added 477 files, including all of `node_modules` (93,889 insertions) |
| `d0a76e7` | `Fixed image paths` | Changed `/src/img/...` to `src/img/...` |
| `f406027` | `Fixed image paths - removed src/ from path` | Another path adjustment |
| `983b79f` | `Fixed image paths - removed src/ from path` | Another path adjustment |
| `eb7cd4c` | `Fixed image paths - removed src/ from path` | Final path adjustment |

**Interpretation:** the image-path history is a clear sign that asset path handling is fragile. Four consecutive commits were spent correcting the same class of problem. A proper asset pipeline and a single deployment root will eliminate this.

### 3.3 Git hygiene findings

1. **`node_modules` is versioned.** This is the largest repository-hygiene issue. It makes clones heavier, introduces platform-specific binaries (Windows `.node` files), and creates noisy diffs.
2. **No `.gitignore`.** Future build output, local env files, caches, and editor files can be accidentally committed. No secrets were observed in the repository, but the absence of an ignore file is a risk.
3. **No tags or releases.** There is no stable reference point for the current static site. Before migration, tag the current commit (for example `static-v1`) so it can always be restored.
4. **No README or onboarding docs.** A new contributor cannot determine how to run, build, or deploy the project.
5. **No license file.** `package.json` declares `ISC`, but there is no `LICENSE` file.
6. **No branch protection or PR workflow evidence.** All commits are direct to `main`.
7. **Repository ownership needs confirmation.** The GitHub account is `olasunkamiabdulrasheed-design`, while the portfolio brand is “Eddie Mich”. Confirm that this account/repository is the intended long-term owner before connecting Vercel/Render.

---

## 4. Repository structure

### 4.1 Actual tree (excluding `node_modules` contents)

```text
my-portfolio/
├── .git/
├── node_modules/                     # TRACKED: 465 files, 17.8 MB on disk
├── src/
│   ├── img/
│   │   ├── 22.05.2026_20.56.59_REC.png   342 KB, 765×444
│   │   ├── 8689248.jpg                   358 KB, 2657×1483
│   │   ├── Screenshot (83).png          1,395 KB, 1890×969
│   │   ├── Screenshot (84).png          1,474 KB, 1888×940
│   │   ├── image.png                    1,766 KB, 1892×968
│   │   ├── image2.png                    519 KB, 1898×970
│   │   └── logo.png                      825 KB, 1024×1024
│   ├── index.html                        30,028 bytes, 496 lines
│   ├── input.css                         22 bytes, 1 line
│   └── output.css                        79,211 bytes, 2,566 lines
├── package.json                          437 bytes
├── package-lock.json                     34,745 bytes, 1,037 lines
└── (no README, .gitignore, LICENSE, CI, deployment config, backend, tests)
```

### 4.2 File inventory

| Path | Size | Role | Notes |
|---|---:|---|---|
| `package.json` | 437 B | npm metadata/scripts | Only `dev` and failing `test` scripts |
| `package-lock.json` | 34,745 B | npm lockfile | Locks Tailwind 4.3.0 and transitive deps |
| `src/index.html` | 30,028 B / 496 lines | Entire site | Markup + inline CSS + inline JS |
| `src/input.css` | 22 B / 1 line | Tailwind source | Only `@import "tailwindcss";` |
| `src/output.css` | 79,211 B / 2,566 lines | Generated Tailwind CSS | **Not linked by the page**; stale |
| `src/img/*` | ~6.5 MB total | Project screenshots + logo | Logo unused; screenshots used in project cards |
| `node_modules/*` | 465 tracked files | Installed dependencies | Should not be tracked |

### 4.3 Missing structure

There is no:

- `frontend/` or `backend/` split.
- `public/` directory or favicon.
- `src/components`, `src/pages`, `src/data`, `src/lib`.
- `requirements.txt`, `pyproject.toml`, `manage.py`, Django apps.
- `Dockerfile`, `render.yaml`, `vercel.json`, `netlify.toml`.
- `.github/workflows`.
- `README.md`, `LICENSE`, `.gitignore`, `.editorconfig`, `.env.example`.
- `robots.txt`, `sitemap.xml`, `404.html`.
- Test, lint, format, or type-check configuration.

---

## 5. Existing architecture

### 5.1 Runtime architecture

```text
┌──────────────────────────────────────────────────────────────┐
│ Browser                                                      │
│                                                              │
│  src/index.html                                              │
│    ├── Tailwind runtime JIT  ← https://cdn.tailwindcss.com   │
│    ├── Inter font            ← fonts.googleapis.com (HTTP 400)│
│    ├── AOS CSS/JS 2.3.1      ← unpkg.com                     │
│    ├── Font Awesome 6 beta3  ← cdnjs.cloudflare.com          │
│    ├── Hero image            ← images.pexels.com (hotlink)   │
│    └── Local images          ← src/img/*.png|jpg             │
│                                                              │
│  Inline <style> blocks (head + end of body)                  │
│  Inline <script> (AOS init, mobile menu, scroll behavior)    │
└──────────────────────────────────────────────────────────────┘

No server application
No API
No database
No authentication
No form submission
No build/deploy pipeline defined
```

### 5.2 Build architecture

`package.json` defines only:

```json
"dev": "npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch"
```

This watches Tailwind source and regenerates `src/output.css`. It does **not**:

- Serve `index.html`.
- Copy assets.
- Minify for production.
- Link the generated CSS into the HTML.
- Deploy anything.

The page instead loads Tailwind from a CDN at runtime. Therefore:

- `npm run dev` produces a stylesheet that the page never uses.
- `src/input.css` is effectively unused by the live page.
- `src/output.css` is a committed build artifact with no consumer.
- There are **three competing styling paths**: CDN Tailwind, local generated CSS, and inline `<style>` blocks.

### 5.3 Deployment architecture

Unknown. There is no evidence of how the current site is deployed:

- No `vercel.json`, `netlify.toml`, `render.yaml`, `Dockerfile`, `CNAME`, or GitHub Actions workflow.
- No root `index.html`.
- No documented deployment command.
- The only HTML entry point is `src/index.html`, so a static host configured at the repository root would not serve the site unless the host is explicitly pointed at `src/` or a build copies it.

This is a **P0 deployment ambiguity**: the repository does not currently describe a reproducible production deployment.

### 5.4 Current framework/dependency reality

| Planned technology | Present? | Evidence |
|---|---|---|
| React | **No** | No React dependency, no JSX/TSX, no component files |
| TypeScript | **No** | No `tsconfig.json`, no `.ts`/`.tsx` files |
| Tailwind CSS | **Partially** | CDN runtime + local CLI generated CSS, but local CSS unused |
| Django | **No** | No Python files, no `manage.py` |
| Django REST Framework | **No** | No Python dependencies |
| PostgreSQL | **No** | No database config or driver |
| Vercel config | **No** | No `vercel.json` |
| Render config | **No** | No `render.yaml` |

“Django”, “Python”, and “full-stack” appear only as **marketing copy** in the page, not as implementation.

---

## 6. Dependency inventory

### 6.1 `package.json`

```json
{
  "name": "eddie-potfolio",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "test": "echo \"Error: no test specified\" && exit 1",
    "dev": "npx @tailwindcss/cli -i ./src/input.css -o ./src/output.css --watch"
  },
  "keywords": [],
  "author": "",
  "license": "ISC",
  "type": "commonjs",
  "dependencies": {
    "@tailwindcss/cli": "^4.3.0",
    "tailwindcss": "^4.3.0"
  }
}
```

| Dependency | Declared range | Locked version | Classification | Notes |
|---|---|---|---|---|
| `tailwindcss` | `^4.3.0` | `4.3.0` | Runtime/build | CSS framework |
| `@tailwindcss/cli` | `^4.3.0` | `4.3.0` | Build tool | Should normally be a dev dependency |
| `@tailwindcss/oxide` | transitive | `4.3.0` | Native build engine | Platform-specific binary |
| `@tailwindcss/node` | transitive | `4.3.0` | Build support | |
| `lightningcss` | transitive | locked | CSS transformer | Platform-specific binary |
| `@parcel/watcher` | transitive | locked | File watcher | Platform-specific binary |
| `enhanced-resolve`, `jiti`, `magic-string`, `picomatch`, etc. | transitive | locked | Build support | |

**Observations:**

- No React, React DOM, TypeScript, Vite, Next.js, ESLint, Prettier, Vitest/Jest, Playwright, or form/validation libraries.
- `@tailwindcss/cli` and `tailwindcss` are in `dependencies`, not `devDependencies`.
- `main` points to `index.js`, which does not exist.
- The package name is misspelled: `eddie-potfolio` (should be `portfolio`).
- `description`, `keywords`, and `author` are empty.
- `test` is a deliberate failure stub.
- No `build`, `start`, `preview`, `lint`, or `typecheck` scripts.
- No `engines` or `packageManager` field.
- `"type": "commonjs"` is inconsistent with the modern ESM tooling used by Tailwind v4, though it does not currently break anything because there is no application JS.

### 6.2 Lockfile

- `package-lock.json` is present and uses `lockfileVersion: 3`.
- Tailwind packages are pinned at `4.3.0`.
- The lockfile references optional platform binaries for multiple operating systems, but the committed `node_modules` only contains Windows binaries.

### 6.3 External runtime dependencies

| Resource | URL/version | Verified status | Risk |
|---|---|---|---|
| Tailwind CDN | `https://cdn.tailwindcss.com` | HTTP 200 (`text/javascript`) | Unpinned, runtime JIT, not recommended for production; adds render-time work and network dependency |
| Google Fonts Inter | `https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;400;500;600;700;800&display=swap` | **HTTP 400** | Invalid URL; Inter never loads; falls back to `system-ui` |
| AOS CSS | `https://unpkg.com/aos@2.3.1/dist/aos.css` | HTTP 200 | Third-party CDN; no SRI |
| AOS JS | `https://unpkg.com/aos@2.3.1/dist/aos.js` | HTTP 200 | Loaded synchronously in `<head>`; no SRI |
| Font Awesome | `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css` | HTTP 200 | Beta version from 2021; `fa-tailwind` is not present in this stylesheet |
| Pexels hero | `https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?...w=1600` | HTTP 200 (`image/jpeg`) | Hotlinked third-party image; availability and licensing/credit need review |

**Font verification detail:** the exact Google Fonts URL in the HTML returns **400 Bad Request**. A control URL using the standard weight syntax (`family=Inter:wght@300;400;500;600;700;800`) returns **200**. This means the intended Inter font is not loading; the page silently uses the fallback.

**Icon verification detail:** the Font Awesome 6.0.0-beta3 CSS was fetched and searched. `fa-python`, `fa-js`, `fa-git-alt`, `fa-html5`, and `fa-css3-alt` exist. `fa-tailwind` does **not** exist, so the Tailwind skill card at `src/index.html:190` renders without its intended icon.

### 6.4 Absent dependency categories

- Frontend framework/runtime: React, React DOM, router, state/data fetching.
- TypeScript toolchain: `typescript`, `@types/*`, `tsconfig`.
- Bundler/dev server: Vite, Next.js, Parcel, Webpack.
- Styling pipeline: PostCSS config, autoprefixer, Tailwind content config (v4 uses CSS-first, but no explicit source config).
- Icons: local/tree-shakable icon package.
- Forms/validation: React Hook Form, Zod, etc.
- Backend: Django, DRF, psycopg, gunicorn, whitenoise, django-cors-headers.
- Testing: pytest, Playwright, Vitest, Testing Library.
- Quality: ESLint, Prettier, Stylelint.
- CI/CD and deployment tooling.

---

## 7. Assets and content inventory

### 7.1 Local images

| File | Dimensions | Size | Used? | Visual/content notes |
|---|---:|---:|---|---|
| `22.05.2026_20.56.59_REC.png` | 765×444 | 342 KB | Project 5 | “FashionStyle” online-shopping e-commerce hero |
| `8689248.jpg` | 2657×1483 | 358 KB | Project 6 | “Barber Shop — Grooming for guys” hero |
| `Screenshot (83).png` | 1890×969 | 1,395 KB | Project 1 | “Truly Asake” fashion/elegance hero |
| `Screenshot (84).png` | 1888×940 | 1,474 KB | Project 2 | “Eazy-Wayz Logistics” truck/logistics hero |
| `image.png` | 1892×968 | 1,766 KB | Project 3 | Screenshot of an **earlier version of this portfolio** (Python book hero) |
| `image2.png` | 1898×970 | 519 KB | Project 4 | “Eddie Mich Gadget” luxury-gadgets store |
| `logo.png` | 1024×1024 | 825 KB | **No** | “EDDIE” monogram/wordmark on white background; cyan/silver/navy |

**Total local image weight:** ~6.5 MB. Six project screenshots alone are ~5.7 MB. The largest single image is ~1.8 MB.

**Asset findings:**

- All six project images are referenced with `alt=""` (`src/index.html:213,233,253,273,294,314`). These images convey project identity, so empty alt text loses information for screen-reader users and search engines.
- No `width`, `height`, `loading="lazy"`, `decoding="async"`, `srcset`, or `<picture>` usage. This risks layout shift and unnecessary bandwidth.
- No `object-fit`/`aspect-ratio` on the images inside fixed-height `h-48` cards. Presentation depends on Tailwind preflight and intrinsic dimensions, producing inconsistent cropping.
- Filenames contain spaces and parentheses (`Screenshot (83).png`), which are fragile in URLs, shell commands, and CI.
- The image path is relative (`img/...`), so it only works when the document is served from `src/`. This is exactly what caused the repeated path-fix commits.
- `logo.png` is not used anywhere. It is a large, white-background PNG, not an SVG or transparent favicon-ready asset.
- `image.png` is a screenshot of an older version of this same portfolio, not the current design. If reused as a “Portfolio Website” project image, it may look outdated or confuse visitors.
- The hero image is hotlinked from Pexels rather than stored locally. It adds a third-party dependency and possible licensing/credit obligations.

### 7.2 Brand and design tokens observed

| Token | Current value/usage | Evidence |
|---|---|---|
| Primary color | Indigo (`indigo-600`, `indigo-700`, `indigo-500`, `indigo-400`) | Navbar, buttons, headings, footer |
| Accent | Purple (`purple-500`, `purple-50`) and gradient indigo→purple | `.gradient-text`, hero glow, project cards |
| Backgrounds | White, `gray-50`, `gray-900` footer | Sections |
| Typography | Intended Inter, weights 300–800 | Google Fonts link (broken) |
| Radius | `rounded-full` buttons/badges, `rounded-2xl` cards | Throughout |
| Motion | AOS fade/zoom/flip; hover lift on project cards; pulse/ping | `data-aos`, `.project-card`, hero badge |
| Brand wordmark | Text “EddieMich” in nav/footer; separate “EDDIE” logo image | `src/index.html:55,342-345`; `logo.png` |
| Custom CSS | Gradient text, nav underline, card hover, hero overlay | `src/index.html:13-46,487-494` |

**Brand inconsistency:** the text wordmark is “EddieMich” / “Eddie Mich”, while `logo.png` reads “EDDIE”. Confirm the intended brand name and logo treatment.

### 7.3 Content inventory

| Section | Content present | Notes |
|---|---|---|
| `<head>` | Title: “Eddie Mich \| Full-Stack Developer Portfolio”; `lang="en"`; viewport | No description/OG/canonical/favicon |
| Navbar | Home, About, Skills, Projects, Contact | Contact target missing |
| Hero | “Eddie Mich”; “Full-Stack Developer”; “I build modern, scalable web applications using Django, Tailwind, and Python. Turning ideas into powerful digital solutions.”; View My Work; Contact Me; Python/JS visual; SCROLL indicator | Strong headline; contact CTA dead |
| About | “Passionate developer creating impactful web experiences”; bio; four checkmarks: Full-Stack Dev, Django Expert, 6+ Projects, Problem Solver; quote “Code is poetry. Build something people need.” | Claims need validation |
| Skills | HTML5, CSS3, JavaScript, Python, SQL, Django, Tailwind, Git | Tailwind icon missing |
| Projects | Six cards: Fashion Design Website, Logistics Website, Portfolio Website, Phone & Gadget Store, Full E-commerce Platform, Barber Shop Website | Descriptions and stacks present; no live/repo links |
| Footer | Brand/bio; tech badges; Quick Links; My Projects; contact email/phone/WhatsApp; social icons; copyright; Privacy/Terms/Hire Me; scroll-to-top | Many placeholder links; copyright says 2025 |
| Contact | Email `eddiemich3@gmail.com`; phone `09114725046`; WhatsApp `+234 911 472 5046` | No contact section or form |

### 7.4 Project inventory

| # | Title | Description in page | Tags | Image | Link? | Notes |
|---|---|---|---|---|---|---|
| 1 | Fashion Design Website | “Modern e-commerce platform for fashion brands with product showcase and shopping cart.” | Tailwind/CSS, Python, Django | `Screenshot (83).png` | None | Screenshot shows “Truly Asake” brand; permission/ownership needed |
| 2 | Logistics Website | “Track shipments, manage deliveries, and real-time logistics dashboard.” | Tailwind, Python, SQL | `Screenshot (84).png` | None | Screenshot shows “Eazy-Wayz Logistics” |
| 3 | Portfolio Website | “Personal portfolio showcasing skills, projects, and professional experience.” | HTML/CSS, Tailwind, JavaScript | `image.png` | None | Image is an older version of this portfolio |
| 4 | Phone & Gadget Store | “E-commerce platform for smartphones, accessories, and electronics.” | Javascripts, SQL, Tailwind, Django | `image2.png` | None | “Javascripts” typo; screenshot shows “Eddie Mich Gadget” |
| 5 | Full E-commerce Platform | “Complete online store with cart, checkout, payment integration, and admin panel.” | Python/Django, JavaScript, SQL | `22.05.2026_20.56.59_REC.png` | None | Payment/admin claims unverified |
| 6 | Barber Shop Website | “Booking system, service showcase, and appointment management for barbers.” | HTML/CSS, JavaScript | `8689248.jpg` | None | Screenshot shows “Barber Shop” brand |

**Content gap:** no project has a live demo URL, repository URL, case study, role, timeline, or measurable outcome. For a premium engineering portfolio, the project section currently proves visual design more than engineering depth.

### 7.5 Reusable components/patterns

These are worth preserving conceptually (not copy-pasting the HTML wholesale):

1. **Navbar** — fixed, blurred white header; desktop anchor links; mobile menu pattern.
2. **Hero** — full-viewport image + gradient overlay; availability badge; primary/secondary CTAs; tech-stack visual; scroll indicator.
3. **Section heading** — eyebrow label + large heading with gradient emphasis + supporting line.
4. **About** — two-column bio + proof points + quote card.
5. **Skills grid** — icon cards with hover elevation.
6. **Project card** — image, title, summary, technology pills, hover lift.
7. **Footer** — four-column layout, brand bio, quick links, project links, contact/social, bottom bar, scroll-to-top.
8. **Design language** — indigo/purple gradients, Inter, generous whitespace, rounded cards, soft shadows, subtle motion.
9. **Content** — headline, bio, quote, skill list, six project descriptions, contact details.
10. **Assets** — all seven images, especially the six project screenshots and the logo (after optimization/permission review).

### 7.6 Preservation list

Preserve before/during migration:

- Current commit as a tag/branch (`static-v1` or similar).
- All original images, including `logo.png` and the older `image.png`.
- All copy/content, even where it needs editing, so nothing is lost.
- The current page as a visual reference and fallback until the new site is live.
- The intended brand palette/typography direction.
- The section order and overall narrative.
- Contact details and WhatsApp link (after confirming they are current).
- `package-lock.json` until the new frontend has its own lockfile.
- Git history; do not rewrite it casually.

Do **not** preserve:

- CDN Tailwind usage in production.
- AOS as the animation system.
- Font Awesome beta.
- The broken Google Fonts URL.
- Inline CSS/JS in a monolith.
- Tracked `node_modules`.
- Placeholder links.

---

## 8. Existing functionality

| Feature | Evidence | Status | Notes |
|---|---|---|---|
| Desktop anchor navigation | `href="#home"`, `#about`, `#skills`, `#projects`; matching section IDs | **Works** | Smooth scroll handler intercepts valid targets |
| Contact navigation | `href="#contact"` at 64, 82, 117, 369, 437 | **Broken** | No element with `id="contact"`; click does nothing (handler finds no target) |
| Mobile menu toggle | Button at 69-71; menu at 76-84; JS at 456-463 | **Broken** | `#mobileNavMenu { display:none }` at ≤768px overrides the toggle; menu is never visible |
| Mobile menu close-on-link-click | JS at 460-462 | **Unreachable** | Menu cannot open |
| Navbar shadow on scroll | JS at 466-473 | **Partially works** | Adds `shadow-xl` and `bg-white/95`; only removes `shadow-xl`; `bg-white/95` is already present |
| Smooth scroll for anchors | JS at 476-484 | **Partially works** | Works for valid IDs; throws for `href="#"` because `querySelector('#')` is invalid |
| AOS reveal animations | AOS CSS/JS in head; `AOS.init` at 453; `data-aos` attributes | **Works only if CDN loads** | If AOS fails, `AOS.init` throws and the rest of the inline script (menu, smooth scroll) never initializes |
| Scroll-to-top | Footer link `href="#home"` at 443 | **Works** | Uses same smooth-scroll handler |
| Hero background image | Pexels hotlink at 91 | **Works if network allows** | Third-party dependency; no local fallback |
| Project cards | Six static cards at 208-327 | **Display only** | No links, no detail pages, no filtering |
| Project images | Six `<img>` tags | **Display, but poor semantics/perf** | Empty alt, no dimensions/lazy loading |
| Email link | `mailto:eddiemich3@gmail.com` at 398, 415 | **Works as a mail client link** | No form; relies on user’s mail client |
| Phone link | `tel:09114725046` at 402 | **Works locally, questionable internationally** | Local Nigerian format; international format would be `+2349114725046` |
| WhatsApp links | `https://wa.me/2349114725046` at 406, 412 | **Works** | No `rel="noopener noreferrer"` (modern browsers default, but best practice) |
| GitHub/Twitter links | `href="#"` at 418, 421 | **Placeholder/broken** | No real profiles |
| Privacy/Terms links | `href="#"` at 435-436 | **Placeholder/broken** | No pages exist |
| Footer project links | `href="#"` at 380-384 | **Placeholder/broken** | No project detail pages |
| Contact form | No `<form>` anywhere | **Absent** | Backend/API required for planned feature |
| API/data fetching | No `fetch`, XHR, or API code | **Absent** | All content hardcoded |
| Database | No DB code/config | **Absent** | No persistence |
| Authentication | None | **Absent** | No user accounts or admin |
| Analytics | None | **Absent** | No measurement |
| SEO metadata | `<title>` and viewport only | **Partial** | No description/OG/Twitter/canonical/JSON-LD |
| Favicon | None | **Absent** | Browsers will request `/favicon.ico` and 404 |
| Responsive layout | Tailwind responsive classes | **Mostly present** | Mobile nav broken; image cards inconsistent; anchor offset issue |
| Accessibility | Some semantic HTML and alt on hero | **Partial** | Missing labels, focus styles, reduced motion, skip link; empty alts |
| Tests | `test` script exits 1 | **Absent** | No test suite |
| Linting/formatting/type checking | None | **Absent** | No configs or scripts |
| CI/CD | None | **Absent** | No workflows |
| Deployment | No config/docs | **Unknown/unreproducible** | Only `src/index.html` exists |

### 8.1 Deterministic bug explanations

#### A. Mobile menu is permanently hidden

The menu markup:

```html
<div id="mobileNavMenu" class="md:hidden hidden ...">
```

The toggle script removes/adds the `hidden` class. But the stylesheet at the end of the document contains:

```css
@media (max-width: 768px) {
  #mobileNavMenu { display: none; }
}
```

Because `#mobileNavMenu` is an ID selector, it wins over the `.hidden` utility class. At ≤768px, the menu is `display:none` regardless of whether `hidden` is present. At ≥768px, `md:hidden` also hides it. **The mobile menu cannot be shown at any viewport width.**

#### B. `href="#"` causes a JavaScript exception

The handler runs for every anchor whose `href` starts with `#`:

```js
const target = document.querySelector(this.getAttribute('href'));
```

For `href="#"`, this evaluates `document.querySelector('#')`, which throws:

```text
DOMException: Failed to execute 'querySelector' on 'Document': '#' is not a valid selector.
```

The exception occurs inside the click listener. The intended `preventDefault()` is never reached, so the browser may also jump to the top. This affects all placeholder links listed above.

#### C. The Google Fonts URL is invalid

The URL uses a malformed axis/weight list:

```text
family=Inter:opsz,wght@14..32,300;400;500;600;700;800
```

It returns HTTP 400. The page therefore does not get the Inter webfont and falls back to `system-ui, sans-serif`. This is a visible typography regression relative to the intended design.

#### D. The generated Tailwind file is stale

`src/output.css` was generated at some point, but the HTML evolved afterward. For example, the footer uses `col-span-2` and `md:col-span-1` (`src/index.html:341,389`), but those selectors are absent from `src/output.css`. This confirms the generated file is not a reliable source of truth. It is also not linked, so the issue is currently latent rather than visible.

#### E. Invalid anchor nesting

The hero CTA block has two anchors but three closing tags:

```html
<a href="#contact" ...>
  Contact Me <i class="fas fa-paper-plane"></i>
</a>
</a>
</a>
```

Verified counts: 33 `<a>` openings vs 35 `</a>` closings. Browsers recover, but the markup is invalid and can produce unpredictable DOM structure.

---

## 9. Problems identified

### 9.1 Severity model

- **P0 — Blocker:** breaks a primary user journey or prevents a reliable production deployment.
- **P1 — High:** significant correctness, performance, accessibility, or maintainability issue.
- **P2 — Medium:** quality/SEO/process issue that should be fixed during migration.
- **P3 — Low:** polish or minor inconsistency.

### 9.2 P0 — Blockers

| ID | Problem | Evidence | Impact |
|---|---|---|---|
| P0-1 | Dead contact target | No `id="contact"`; five links point to `#contact` | Primary conversion path (“Contact Me”, “Hire Me”) does nothing |
| P0-2 | Mobile nav cannot open | `#mobileNavMenu { display:none }` at ≤768px | Mobile visitors cannot navigate via the menu |
| P0-3 | Font URL invalid | HTTP 400 for the exact Google Fonts URL | Intended typography never loads; visual brand inconsistency |
| P0-4 | No reproducible deployment | No root entry, build script, or hosting config | Cannot reliably deploy from this repository as-is |
| P0-5 | Tailwind architecture split | CDN runtime + unused local output + inline CSS | No single source of truth; production performance and maintainability suffer |
| P0-6 | No backend at all for planned contact flow | No form/API/DB | Planned full-stack contact feature is greenfield |

### 9.3 P1 — High

| ID | Problem | Evidence | Impact |
|---|---|---|---|
| P1-1 | `node_modules` tracked | 465 files under `node_modules/`; no `.gitignore` | Clone bloat, platform-specific binaries, noisy diffs, supply-chain surface |
| P1-2 | Invalid HTML | 33 opens vs 35 closes; stray `</a>` at 119-121 | Invalid DOM; maintenance hazard |
| P1-3 | Placeholder links | Footer projects, GitHub, Twitter, Privacy, Terms | Broken UX and credibility; JS exception on click |
| P1-4 | Image weight/optimization | ~5.7 MB screenshots; 1.8 MB largest; no dimensions/lazy/alt | Slow LCP, layout shift, poor mobile experience, accessibility loss |
| P1-5 | Stale committed CSS | `output.css` missing `.col-span-2`/`.md:col-span-1` | Misleading artifact; build reproducibility problem |
| P1-6 | No project links | All six cards are display-only | Portfolio cannot demonstrate live work or code |
| P1-7 | External dependency fragility | CDN Tailwind/AOS/FA/Pexels; no SRI; AOS failure stops all JS | Single points of failure; no offline/fallback behavior |
| P1-8 | Anchor offset under fixed header | Fixed `header` at 51; no `scroll-mt-*` on sections | Section headings can land under the navbar after anchor navigation |
| P1-9 | No tests/lint/type checks | Only failing `test` stub | Regressions are undetectable |
| P1-10 | No README/onboarding | Missing | Project cannot be reliably run by anyone else |

### 9.4 P2 — Medium

| ID | Problem | Evidence | Impact |
|---|---|---|---|
| P2-1 | Accessibility gaps | Icon-only links, no `aria-expanded`, no skip link, no `<main>` landmark, no `aria-current`, empty alts, no focus-visible/reduced-motion handling | WCAG/keyboard/screen-reader barriers |
| P2-2 | SEO gaps | Only title/viewport; no description/OG/Twitter/canonical/JSON-LD/sitemap/robots | Weak sharing, discoverability, and rich results |
| P2-3 | No favicon | No favicon file/link | Browser 404; unbranded tab |
| P2-4 | Logo unused | `logo.png` not referenced | Brand asset wasted; no consistent favicon/OG image |
| P2-5 | Content claims unverified | “Django Expert”, “6+ Projects”, payment/admin claims | Credibility risk if not substantiated |
| P2-6 | Copy errors | “Javascripts” at 281; “6+ Projects” vs 6 cards; 2025 copyright at 432 | Polish/credibility |
| P2-7 | Inconsistent project tag taxonomy | “Tailwind/CSS”, “Python/Django”, “Javascripts” | Harder to filter/display consistently |
| P2-8 | No privacy/terms content | Placeholder links | Legal/compliance risk once contact data is collected |
| P2-9 | Contact info exposure | Email/phone/WhatsApp in plain text | Spam/privacy risk; confirm consent and desired visibility |
| P2-10 | Phone format | `tel:09114725046` | May fail for international visitors; use E.164 |
| P2-11 | No analytics/consent | None | Cannot measure traffic/conversion; consent needed if added |
| P2-12 | No 404/error pages | None | Poor recovery for bad URLs |
| P2-13 | No environment/secrets convention | No `.env.example` | Deployment/secrets mistakes likely |
| P2-14 | No license file | `package.json` says ISC; no `LICENSE` | Legal ambiguity for reuse |
| P2-15 | Windows-only native binaries committed | `@tailwindcss/oxide-win32-x64-msvc`, `lightningcss-win32-x64-msvc`, `@parcel/watcher-win32-x64` | Non-Windows clones may fail until reinstall |

### 9.5 P3 — Low/polish

- Package name typo `eddie-potfolio`.
- `main: index.js` points to a nonexistent file.
- Empty `description`, `keywords`, `author`.
- `test` script intentionally fails.
- `"type": "commonjs"` with no application JS.
- No `engines`/`packageManager` pin.
- Repeated, non-descriptive commit messages.
- No tags/releases.
- Direct-to-`main` workflow.
- `overflow-x-hidden` on `<body>` can mask layout bugs.
- No `rel="noopener noreferrer"` on external `target="_blank"` links.
- Hero image alt “Tech background” is generic; if decorative, `alt=""` may be more appropriate.
- Logo is a `<div>` rather than a home link.
- Navbar scroll handler adds `bg-white/95` redundantly.
- No active-section state in navigation.
- No `theme-color` meta.
- No `prefers-reduced-motion` handling for smooth scroll/AOS/pulse animations.
- Footer grid uses `grid-cols-2` on mobile with `col-span-2` on first/last columns; verify visual balance after redesign.

---

## 10. Migration recommendations

### 10.1 Core recommendation

**Rebuild the frontend; reuse the content and assets.** Do not attempt to incrementally refactor the 496-line HTML file into React in place.

Why:

- The page is a single monolith with intertwined markup, inline CSS, inline JS, CDN dependencies, and no component boundaries.
- Several behaviors are broken at the structural level (mobile menu, contact target, placeholder links), so preserving the current implementation preserves bugs.
- The content and visual direction are reusable; the implementation is not.
- A clean component model will be cheaper to maintain than patching the current file.

### 10.2 Recommended delivery model

Use a **monorepo** with independently deployed `frontend/` and `backend/` directories:

- Frontend on Vercel.
- Backend + PostgreSQL on Render.
- One repository for atomic changes to API contracts, content types, and UI.
- Separate deploy roots prevent Vercel from trying to build Django and Render from trying to build React.

Split into separate repositories only if independent ownership, release cadence, or access control demands it. For a solo portfolio, a monorepo is simpler.

### 10.3 Phased migration plan

#### Phase 0 — Freeze and baseline (no code changes)

1. Tag the current commit (`static-v1`) or create a `legacy/static-v1` snapshot branch.
2. Capture full-page screenshots at desktop/tablet/mobile widths.
3. Export the current copy into a content inventory document.
4. Record current contact details, project descriptions, and image mapping.
5. Confirm ownership/permission for all project screenshots and brands.
6. Confirm the canonical domain, GitHub account, Vercel account, and Render account.

**Exit criteria:** a restorable baseline and an approved content inventory.

#### Phase 1 — Content and asset cleanup

1. Rename images to stable, URL-safe names (`project-fashion.webp`, `project-logistics.webp`, etc.).
2. Keep original PNG/JPG files in an archive; generate optimized WebP/AVIF derivatives.
3. Capture fresh project screenshots at consistent viewport sizes where possible.
4. Create an SVG version of the logo; generate favicon and OG image derivatives.
5. Fix copy: “Javascripts”, “6+ Projects”, copyright year, tag taxonomy, contact format.
6. Validate every project claim and collect live/repo URLs.
7. Decide whether to keep, replace, or locally host the Pexels hero image.
8. Write real Privacy Policy and Terms pages if contact data will be collected.

**Exit criteria:** approved copy deck, optimized assets, and verified project links.

#### Phase 2 — Frontend rebuild

1. Scaffold the chosen React framework with TypeScript and Tailwind (see 10.4).
2. Build a small design system: colors, typography, spacing, buttons, badges, section headings, cards.
3. Implement layout components: Header, MobileNav, Footer, Container, Section.
4. Implement sections: Hero, About, Skills, Projects, Contact.
5. Replace AOS with a modern motion approach that respects `prefers-reduced-motion`.
6. Replace Font Awesome with a tree-shakable icon library.
7. Self-host or correctly load fonts; remove the invalid Google Fonts URL.
8. Add accessible mobile navigation (`aria-expanded`, `aria-controls`, focus trap/Escape handling).
9. Add real routes for project case studies if project detail pages are desired.
10. Add metadata, Open Graph, JSON-LD, sitemap, robots, favicon.
11. Add loading/error/empty states for API-driven content.
12. Add a static content fallback so the page is never blank if the API is down.

**Exit criteria:** feature parity plus fixed navigation, contact entry point, responsive behavior, and accessibility baseline.

#### Phase 3 — Backend and database

1. Create Django project with split settings (`base`, `dev`, `prod`).
2. Add Django REST Framework, PostgreSQL driver, CORS, WhiteNoise, environment configuration.
3. Model the content: profile, skills, projects, technologies, project images, contact messages, social links.
4. Expose read-only public endpoints for profile/skills/projects.
5. Expose a validated, throttled `POST /api/v1/contact/` endpoint.
6. Configure Django admin for content editing.
7. Add email notification for contact submissions (provider TBD).
8. Add spam protection: honeypot, rate limiting, optional Turnstile.
9. Add tests for models, serializers, endpoints, validation, and permissions.
10. Seed the database from the approved content inventory.

**Exit criteria:** API contract documented, tests passing, admin usable, contact submissions delivered/persisted.

#### Phase 4 — Integration

1. Add a typed API client in the frontend.
2. Wire project/skills/profile data to the API with sensible caching/revalidation.
3. Implement the contact form with client + server validation, success/error states, and accessible error messaging.
4. Configure CORS for production and Vercel preview URLs.
5. Add environment-specific API URLs.
6. Verify no secrets are exposed to the browser.

**Exit criteria:** end-to-end contact flow works in preview; public content renders from the API; fallback works.

#### Phase 5 — Deployment

1. Create Vercel project with root directory `frontend`.
2. Create Render web service with root directory `backend`.
3. Provision Render PostgreSQL.
4. Configure environment variables and secrets in both dashboards.
5. Run migrations and seed data.
6. Configure custom domains, HTTPS, and redirects.
7. Configure backups and monitoring.
8. Add preview deployments for pull requests.

**Exit criteria:** production URLs work; health check passes; contact email arrives; rollback path documented.

#### Phase 6 — QA and cutover

1. Cross-browser/responsive testing.
2. Keyboard/screen-reader testing and axe scan.
3. Lighthouse/performance budgets.
4. SEO validation (metadata, sitemap, robots, structured data).
5. Contact form abuse/rate-limit testing.
6. Load smoke test.
7. DNS cutover with TTL planning.
8. Keep the legacy static site available until the new site is verified.
9. Monitor errors, uptime, and contact deliverability for at least one week.

**Exit criteria:** parity checklist complete, no P0/P1 defects, rollback verified.

### 10.4 Frontend framework decision

The planned stack says “React + TypeScript + Tailwind CSS” and Vercel. Two valid choices:

| Option | Pros | Cons | Recommendation |
|---|---|---|---|
| **Next.js App Router (React)** | SSG/ISR for SEO, image optimization, metadata API, Vercel-native, project detail pages, fast static delivery | Slightly more framework complexity; server/client component boundaries | **Recommended** for a public portfolio where SEO and sharing matter |
| **Vite + React SPA** | Simplest React setup; very fast dev; clear separation from Django API | Client-rendered by default; weaker SEO unless prerendered; needs manual metadata/sitemap | Acceptable if the site will remain a single page and SEO is handled separately |

**Recommendation:** use **Next.js (React + TypeScript + Tailwind)** on Vercel, with Django purely as the API/admin. This preserves the SEO advantage of the current static HTML while enabling React components and API-driven content. If the owner strongly prefers a pure SPA, use Vite and add prerendering/static metadata.

Do **not** use Create React App; it is deprecated and not appropriate for a new build.

### 10.5 Backend scope recommendation

Keep the backend focused:

- Public read-only content API.
- Contact submission endpoint.
- Django admin for content management.
- No public user accounts, payments, e-commerce, or CMS beyond what the portfolio needs.

Do not build features that the current site does not require (blog, testimonials, scheduling, payments) unless the owner explicitly adds them to scope. A premium portfolio needs excellent presentation, credible project evidence, and a reliable contact path — not a large application.

### 10.6 Data migration

There is **no existing database**, so there is no data migration in the traditional sense. The migration is:

1. Extract current content into structured fixtures/JSON.
2. Validate and correct it with the owner.
3. Load it into PostgreSQL via a seed command or fixtures.
4. Keep the static content as a fallback in the frontend repository.

### 10.7 Git migration recommendation

1. Tag the current commit before changes.
2. Add `.gitignore` and untrack `node_modules` with `git rm -r --cached node_modules` (this removes it from the index, not the working tree).
3. Commit the removal separately so history remains understandable.
4. Optionally rewrite history later with `git filter-repo` to remove `node_modules` blobs. Do this only after coordinating with all clones; it requires force-pushing and is not necessary for functionality.
5. Create a `migration/full-stack` branch for the rebuild; keep `main` deployable until cutover.
6. Use conventional, scoped commit messages going forward.
7. Add a README with setup, architecture, environment, and deployment instructions.

### 10.8 What not to do

- Do not delete the current `src/` directory or images.
- Do not “fix” the current HTML and call it migrated.
- Do not keep Tailwind CDN in production.
- Do not keep AOS as the production animation system.
- Do not keep Font Awesome 6 beta.
- Do not hardcode the API URL or secrets in frontend code.
- Do not store uploaded media on Render’s ephemeral filesystem.
- Do not expose Django admin without strong authentication and HTTPS.
- Do not collect contact data without a privacy policy and retention decision.
- Do not rewrite Git history before the owner confirms it is safe.

### 10.9 Parity checklist for cutover

- [ ] Every navigation target exists (`#home`, `#about`, `#skills`, `#projects`, `#contact`).
- [ ] Mobile menu opens/closes with mouse, touch, and keyboard.
- [ ] Contact CTA reaches a working form or contact section.
- [ ] Contact form validates, submits, shows success/error, and is rate-limited.
- [ ] All six projects have correct images, descriptions, tags, and links.
- [ ] All images have appropriate alt text, dimensions, and optimized formats.
- [ ] Fonts load correctly and are self-hosted or validly linked.
- [ ] No placeholder `href="#"` remains.
- [ ] No JavaScript console errors on any page.
- [ ] All external links use correct URLs and safe `rel` attributes.
- [ ] Metadata, OG image, favicon, sitemap, and robots are present.
- [ ] Keyboard navigation and focus states are visible.
- [ ] `prefers-reduced-motion` is respected.
- [ ] Lighthouse performance/accessibility/SEO targets are met.
- [ ] API health check, migrations, backups, and rollback are verified.
- [ ] Legacy site remains available until sign-off.

---

## 11. Proposed target architecture

### 11.1 High-level architecture

```text
┌──────────────────────────────┐
│ Visitor browser              │
└──────────────┬───────────────┘
               │ HTTPS
               ▼
┌──────────────────────────────┐
│ Vercel                       │
│ Next.js (React + TS + TW)    │
│  - SSG/ISR public pages      │
│  - Project case studies      │
│  - Contact form UI           │
│  - Metadata/sitemap/robots   │
└──────────────┬───────────────┘
               │ JSON over HTTPS
               ▼
┌──────────────────────────────┐
│ Render                       │
│ Django + DRF                 │
│  - Public read-only API      │
│  - Contact POST endpoint     │
│  - Django admin              │
│  - Email notifications       │
└──────────────┬───────────────┘
               │ SQL
               ▼
┌──────────────────────────────┐
│ Render PostgreSQL            │
│  - profile/skills/projects   │
│  - technologies/images       │
│  - contact messages          │
└──────────────────────────────┘

Static project images: frontend/public or object storage
Transactional email: external provider (TBD)
```

### 11.2 Frontend responsibilities

- Render public pages with strong SEO (SSG/ISR).
- Provide accessible navigation and responsive layout.
- Display profile, skills, projects, and contact information.
- Submit contact form to Django API.
- Handle loading, error, and empty states.
- Provide static fallback content if the API is unavailable.
- Host optimized static images and brand assets.
- Enforce performance/accessibility budgets.

### 11.3 Backend responsibilities

- Serve public content via DRF.
- Validate and accept contact submissions.
- Send notification email and/or persist messages.
- Provide Django admin for content editing.
- Enforce throttling, CORS, and security settings.
- Run migrations and health checks.
- Expose an OpenAPI schema for the frontend contract.

### 11.4 Proposed database model

Keep it minimal and mapped to existing content:

```text
SiteProfile (singleton)
  - full_name
  - headline
  - bio
  - email
  - phone
  - whatsapp
  - location
  - availability
  - hero_image
  - quote
  - resume_url (optional)

SocialLink
  - label
  - url
  - icon_key
  - order

Skill
  - name
  - category
  - icon_key
  - order

Technology
  - name
  - slug

Project
  - title
  - slug
  - summary
  - description
  - cover_image
  - live_url
  - repo_url
  - year
  - featured
  - order
  - technologies (M2M -> Technology)

ProjectImage
  - project (FK)
  - image
  - alt_text
  - order

ContactMessage
  - name
  - email
  - subject (optional)
  - message
  - created_at
  - status (new/read/replied/archived)
  - consent (boolean)
```

Notes:

- `SiteProfile` should be a singleton (one row) or a key/value settings model.
- Do not store raw IP addresses unless there is a documented anti-abuse/privacy need; prefer rate-limit keys/hashes.
- If project images are edited through Django admin, use object storage (S3/Cloudinary) rather than Render’s local disk.
- If all images remain static, keep them in `frontend/public/images/` and avoid media uploads entirely.

### 11.5 Proposed API surface

```text
GET  /api/v1/health/                 -> service/database health
GET  /api/v1/profile/                -> profile + social links
GET  /api/v1/skills/                 -> grouped skills
GET  /api/v1/projects/               -> published projects (summary)
GET  /api/v1/projects/{slug}/        -> project detail
POST /api/v1/contact/                -> validated contact submission
```

Optional, only if needed:

```text
GET  /api/v1/projects/?featured=true
GET  /api/v1/projects/?technology=django
```

Do not expose write endpoints publicly. Content writes happen through Django admin.

### 11.6 Proposed repository structure

Recommended Next.js variant:

```text
my-portfolio/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   ├── AUDIT-001.md
│   ├── architecture.md
│   ├── content-inventory.md
│   └── deployment.md
├── frontend/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── MobileNav.tsx
│   │   │   └── Footer.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Projects.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Badge.tsx
│   │       ├── SectionHeading.tsx
│   │       └── ProjectCard.tsx
│   ├── lib/
│   │   ├── api.ts
│   │   ├── content.ts
│   │   ├── seo.ts
│   │   └── validation.ts
│   ├── types/
│   │   └── index.ts
│   ├── public/
│   │   ├── brand/
│   │   │   ├── logo.svg
│   │   │   ├── favicon.ico
│   │   │   ├── icon-192.png
│   │   │   └── icon-512.png
│   │   ├── images/
│   │   │   ├── hero/
│   │   │   └── projects/
│   │   └── og/
│   │       └── default.jpg
│   ├── styles/
│   │   └── globals.css
│   ├── tests/
│   │   ├── e2e/
│   │   └── unit/
│   ├── next.config.ts
│   ├── tsconfig.json
│   ├── package.json
│   └── package-lock.json
├── backend/
│   ├── manage.py
│   ├── pyproject.toml
│   ├── requirements/
│   │   ├── base.txt
│   │   ├── dev.txt
│   │   └── prod.txt
│   ├── config/
│   │   ├── settings/
│   │   │   ├── base.py
│   │   │   ├── dev.py
│   │   │   └── prod.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── apps/
│   │   ├── core/
│   │   │   ├── models.py
│   │   │   ├── serializers.py
│   │   │   ├── views.py
│   │   │   ├── urls.py
│   │   │   └── admin.py
│   │   ├── projects/
│   │   │   ├── models.py
│   │   │   ├── serializers.py
│   │   │   ├── views.py
│   │   │   ├── urls.py
│   │   │   └── admin.py
│   │   └── contact/
│   │       ├── models.py
│   │       ├── serializers.py
│   │       ├── views.py
│   │       ├── urls.py
│   │       └── admin.py
│   ├── tests/
│   ├── fixtures/
│   │   └── seed.json
│   ├── templates/
│   │   └── emails/
│   │       └── contact_notification.html
│   └── build.sh
├── infra/
│   ├── vercel.json
│   └── render.yaml
├── archive/
│   └── static-v1/          # copy of current src + assets, if approved
├── .env.example
├── .gitignore
├── .gitattributes
├── .editorconfig
├── README.md
└── LICENSE
```

If Vite is chosen instead of Next.js, replace `frontend/app/` with `frontend/src/` and add `frontend/index.html`, `vite.config.ts`, and `dist/` output configuration. Keep the same component/lib/types/public structure.

### 11.7 Deployment configuration

#### Vercel (frontend)

- Root directory: `frontend`
- Framework preset: Next.js (or Vite)
- Build command: `npm run build`
- Output: `.next` (Next.js) or `dist` (Vite)
- Environment:
  - `NEXT_PUBLIC_API_URL=https://api.<domain>`
  - `NEXT_PUBLIC_SITE_URL=https://<domain>`
- Domains: apex + `www` (redirect one to the other)
- Preview deployments: enabled for PRs
- Security headers: CSP, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`

#### Render (backend)

- Service type: Web Service
- Root directory: `backend`
- Runtime: Python
- Build command: install dependencies, collect static, run migrations
- Start command: `gunicorn config.wsgi:application`
- Health check: `/api/v1/health/`
- Database: Render PostgreSQL (same region)
- Environment:
  - `DATABASE_URL`
  - `SECRET_KEY`
  - `DEBUG=0`
  - `ALLOWED_HOSTS=api.<domain>`
  - `CORS_ALLOWED_ORIGINS=https://<domain>,https://www.<domain>`
  - `CSRF_TRUSTED_ORIGINS=https://api.<domain>`
  - `EMAIL_*` provider credentials
- Static files: WhiteNoise or object storage
- Media files: object storage if uploads are enabled
- Backups: enable and verify restore
- Logs/monitoring: Render logs + uptime monitor; optionally Sentry

#### DNS

- Apex/`www` → Vercel.
- `api` subdomain → Render.
- TLS certificates managed by hosts.
- Email authentication (SPF/DKIM/DMARC) for the sending domain.

### 11.8 Environment variables (example names)

```text
# Frontend
NEXT_PUBLIC_API_URL=
NEXT_PUBLIC_SITE_URL=

# Backend
DJANGO_SETTINGS_MODULE=config.settings.prod
SECRET_KEY=
DEBUG=0
ALLOWED_HOSTS=
DATABASE_URL=
CORS_ALLOWED_ORIGINS=
CSRF_TRUSTED_ORIGINS=
EMAIL_HOST=
EMAIL_PORT=
EMAIL_HOST_USER=
EMAIL_HOST_PASSWORD=
EMAIL_FROM=
CONTACT_RECIPIENT=
```

Never commit real values. Provide `.env.example` with placeholders only.

### 11.9 CI/CD proposal

GitHub Actions:

- Frontend: install, typecheck, lint, unit tests, build.
- Backend: install, Django system checks, migrations check, tests, lint.
- Optional: Playwright E2E against a preview URL.
- Optional: Lighthouse CI budget.
- Required checks before merge to `main`.
- Vercel preview per PR; Render preview environment optional.

---

## 12. Risks and unresolved questions

### 12.1 Risks

| Risk | Why it matters | Mitigation |
|---|---|---|
| Project screenshots show third-party brands (“Truly Asake”, “Eazy-Wayz”, “Barber Shop”, “FashionStyle”) | Publishing client/third-party work without permission can create legal/brand risk | Confirm ownership/permission in writing; credit or replace images |
| Brand identity inconsistency (`Eddie Mich` vs logo `EDDIE`) | Weakens premium positioning | Decide canonical wordmark; create SVG logo/favicon/OG set |
| GitHub account name differs from brand | Ownership/transfer ambiguity; deployment account confusion | Confirm account ownership; document who controls GitHub/Vercel/Render/DNS |
| Contact PII (email/phone/WhatsApp) is public | Spam, privacy, consent issues | Confirm consent; consider obfuscation/contact form; write privacy policy |
| No live URL/domain information | Cannot verify current deployment or plan redirects | Obtain domain/DNS/hosting details before cutover |
| Render free-tier limitations (cold starts, DB lifecycle) | Production reliability and cost | Confirm plan/region/backups; use paid tier if needed |
| Render ephemeral disk | Uploaded media would disappear on redeploy | Use object storage or keep images static in frontend |
| Email deliverability | Contact form may silently fail or land in spam | Use reputable provider; configure SPF/DKIM/DMARC; monitor |
| Git history contains `node_modules` | Clone size, platform binaries, noisy history | Untrack now; optional history rewrite later |
| Rewriting Git history | Force-push can break clones/forks | Only after owner approval and coordination |
| React SPA SEO regression | Loses current static HTML’s indexability | Use Next.js SSG/ISR or prerender |
| Over-scoping the backend | Adds cost/complexity without user value | Keep API to content + contact; defer blog/e-commerce |
| No content owner/editor workflow | Site goes stale | Django admin + documented content update process |
| Accessibility regressions during redesign | Excludes users; legal/quality risk | WCAG 2.2 AA checks, keyboard tests, axe, manual review |
| Performance regressions from images/fonts/JS | Premium positioning depends on speed | Image budgets, font subsetting, code splitting, Lighthouse CI |
| No backups/rollback | Data loss or failed cutover | Render backups, tagged releases, legacy fallback |
| Analytics without consent | Privacy/compliance risk | Choose privacy-friendly analytics; add consent if required |

### 12.2 Unresolved questions for the owner

1. **Ownership:** Is `olasunkamiabdulrasheed-design/my-portfolio` the canonical repository? Who controls the GitHub, Vercel, Render, and domain accounts?
2. **Domain:** What is the production domain? Is there an existing deployment URL? Are there existing visitors/backlinks to preserve?
3. **Project authenticity:** Are all six projects real, built by Eddie Mich, and safe to publish? Can we show the brand names/screenshots?
4. **Project links:** What are the live demo and repository URLs for each project? If none, should the cards link to case studies instead?
5. **Brand:** Should the public name be “Eddie Mich”, “EddieMich”, or “EDDIE”? Which logo/wordmark is final?
6. **Contact:** Are `eddiemich3@gmail.com` and `+234 911 472 5046` current and approved for public display? Should the phone number be shown at all?
7. **Contact flow:** Should messages be emailed, stored in PostgreSQL, or both? Who receives them? What retention period?
8. **Backend scope:** Is Django admin sufficient for content editing, or is a custom CMS needed? Any need for project CRUD by a non-technical editor?
9. **Project detail pages:** Do you want individual case-study pages, or is a single-page portfolio sufficient?
10. **Frontend framework:** Next.js (recommended for SEO) or Vite SPA? Any preference/constraint?
11. **Content additions:** Do you want a resume download, blog, testimonials, services/pricing, or scheduling? None exist today; confirm scope before building.
12. **Privacy/legal:** Will you provide Privacy Policy and Terms content, or should they be removed until ready?
13. **Analytics:** Do you want analytics? If so, which tool, and what consent regime applies?
14. **Hosting budget:** Are paid Render/Vercel tiers acceptable, or must this stay on free tiers?
15. **Region:** Which Render region is closest to the primary audience (e.g., Frankfurt for Europe/Africa vs Oregon for US)?
16. **Git history:** Is a history rewrite to remove `node_modules` acceptable, or should it remain as-is with only future cleanup?
17. **Accessibility target:** Is WCAG 2.2 AA the target? Any known audience/device constraints?
18. **Browser support:** Which browsers/devices must be supported? This affects Tailwind/browser targets and polyfills.
19. **Timeline:** What is the target launch date, and is there a content-freeze date?
20. **Legacy preservation:** Should the current static site live in `archive/static-v1/`, a separate branch, or only a Git tag?

### 12.3 Assumptions that must be confirmed

- The current content is owned by the site owner and may be reused.
- The screenshots may be published.
- The contact details are current.
- The six projects are genuine.
- The GitHub repository is the intended source of truth.
- The site will be deployed to Vercel + Render as planned.
- PostgreSQL will be the only database.
- No user accounts are required for the public site.
- Django admin is acceptable for content management.

If any assumption is false, adjust the migration plan before implementation.

---

## 13. Evidence appendix

### 13.1 Commands/results used

```text
git status
  -> On branch main
  -> Your branch is up to date with 'origin/main'.
  -> nothing to commit, working tree clean

git branch -a
  -> * main
  -> remotes/origin/HEAD -> origin/main
  -> remotes/origin/main

git log --oneline -15
  -> eb7cd4c Fixed image paths - removed src/ from path
  -> 983b79f Fixed image paths - removed src/ from path
  -> f406027 Fixed image paths - removed src/ from path
  -> d0a76e7 Fixed image paths
  -> a7bb367 Portfolio website

git remote -v
  -> origin https://github.com/olasunkamiabdulrasheed-design/my-portfolio.git (fetch)
  -> origin https://github.com/olasunkamiabdulrasheed-design/my-portfolio.git (push)

git rev-list --left-right --count origin/main...main
  -> 0    0

git tag
  -> (no output)

git ls-files
  -> 12 files outside node_modules
  -> 465 files under node_modules

git count-objects -vH
  -> in-pack: 526
  -> size-pack: 12.41 MiB
```

### 13.2 File counts/line counts

```text
src/index.html     496 lines
src/input.css        1 line
src/output.css   2,566 lines
package-lock.json 1,037 lines
```

### 13.3 HTML structure checks

```text
<a> openings: 33
</a> closings: 35
<section> elements: 4
<section id="...">: home, about, skills, projects
<div> openings: 89
</div> closings: 89
<img> elements: 7
<form> elements: 0
```

### 13.4 Image checks

```text
22.05.2026_20.56.59_REC.png   765 x 444    342 KB
8689248.jpg                  2657 x 1483   358 KB
Screenshot (83).png          1890 x 969   1395 KB
Screenshot (84).png          1888 x 940   1474 KB
image.png                    1892 x 968   1766 KB
image2.png                   1898 x 970    519 KB
logo.png                     1024 x 1024   825 KB
```

### 13.5 External URL checks (2026-11-29)

```text
200  text/javascript  https://cdn.tailwindcss.com
400  Bad Request      https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,300;400;500;600;700;800&display=swap
200  text/css         https://unpkg.com/aos@2.3.1/dist/aos.css
200  text/javascript  https://unpkg.com/aos@2.3.1/dist/aos.js
200  text/css         https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css
200  image/jpeg       https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1600
200  (control)        https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap
```

### 13.6 Font Awesome icon checks

Fetched Font Awesome 6.0.0-beta3 CSS and searched for each icon:

```text
fa-tailwind = False
fa-python   = True
fa-js       = True
fa-git-alt  = True
fa-html5    = True
fa-css3-alt = True
```

### 13.7 Stale CSS checks

Searched `src/output.css` for classes used by the HTML:

```text
col-span-2       = False
md:col-span-1    = False
lg:grid-cols-4   = True
```

The footer uses `col-span-2` and `md:col-span-1`, confirming `output.css` is stale relative to the current HTML.

---

## 14. Audit conclusion

The repository is a **small, content-rich static prototype** with a clear visual direction and reusable assets, but it is **not yet the planned full-stack application**. Its most valuable assets are the copy, six project screenshots, brand palette, and section structure. Its implementation has blocking navigation/contact defects, a broken font request, an unused Tailwind build, no backend, no tests, and poor repository hygiene.

**Recommended path:** preserve the current commit and assets, rebuild the frontend as a componentized React/TypeScript/Tailwind application (Next.js recommended on Vercel), build a focused Django/DRF + PostgreSQL API on Render for content and contact, and migrate the current content through a validated inventory. Do not build on top of the existing HTML monolith, and do not delete the legacy site until the new one has passed the parity checklist.

**No implementation was performed as part of this audit.**
