# Eddie Mich — Portfolio

A multi-page, dark engineering portfolio for **Eddie Mich**, built as a
static-first Next.js application. Phase 1 is frontend only; the Django REST API
and PostgreSQL database are planned for Phase 2.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS 4
- Lucide icons
- No animation framework — reveals and menu transitions are CSS + IntersectionObserver

## Pages

| Route | Purpose |
|---|---|
| `/` | Concise overview with featured work, lab preview, and contact CTA |
| `/about` | Background, working principles, and engineering mindset |
| `/skills` | Full technical profile grouped by frontend, mobile, backend, databases, and tools |
| `/experience` | Project record, delivery approach, and engineering-practice areas |
| `/work` | Complete verified project directory plus the unverified inventory |
| `/work/[slug]` | Individual project case study with per-project stack and links |
| `/lab` | Interactive terminal and architecture explorer |
| `/services` | Service shapes, delivery process, engineering standards, and inquiry path |
| `/contact` | Contact details and the validated inquiry form |

Legacy `/projects` URLs permanently redirect to `/work`.

## Project structure

```text
.
├── frontend/                 # Phase 1 application
│   ├── public/               # Optimized project images, brand mark, OG image
│   ├── scripts/              # Image optimization and browser QA
│   └── src/
│       ├── app/              # Routes, metadata, sitemap, robots, error states
│       ├── components/       # layout, sections, projects, ui
│       ├── data/             # Typed content (projects/profile/skill/experience)
│       ├── hooks/            # Recruiter/client mode provider
│       ├── lib/              # Content adapter, validation, utilities
│       └── types/            # Shared TypeScript contracts
├── docs/                     # Audit and review notes
└── src/                      # Legacy static portfolio (reference only)
```

The content layer (`src/lib/content.ts`) is async even though it currently reads
local data. That lets Phase 2 replace the function bodies with Django API calls
without changing page or component contracts.

## Editing projects and links

All project content lives in **`frontend/src/data/projects.ts`**.

- `projects` — projects with enough verified source material for a case study.
  Each entry has its own `stack` (`frontend`, `backend`, `database`,
  `integrations`), `role`, `status`, `links` (`live`, `repo`, `extra`), and
  `architecture` nodes.
- `projectInventory` — named projects from the brief that still need source
  details. They are listed on `/work` but no description, stack, role, or URL is
  invented for them.

To publish a missing URL, set `links.live` or `links.repo` to a validated https
URL. To add an inventory project as a full case study, move it into `projects`
with verified content and add its screenshot to `public/images/projects/` plus
`src/data/image-manifest.json`. The UI shows “needs your input” when a link is
absent.

## Getting started

```bash
cd frontend
npm install
cp .env.example .env.local   # then set NEXT_PUBLIC_SITE_URL
npm run dev
```

Open `http://localhost:3000`.

### Available scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript without emitting |
| `npm run qa` | Browser QA suite against a running server |
| `npm run optimize:images` | Regenerate WebP assets and the image manifest from `../src/img` |

## Environment

`NEXT_PUBLIC_SITE_URL` is used for canonical URLs, Open Graph, `sitemap.xml`, and
`robots.txt`. It falls back to `http://localhost:3000`, so set it for any real
deployment.

## QA suite

The QA script uses `playwright-core` with an installed Chrome or Edge. It does
not download a browser.

```bash
cd frontend
npm run build
npm run start -- --port 3111

# in another terminal
QA_BASE_URL=http://localhost:3111 npm run qa
```

Optional overrides:

- `CHROME_PATH` — full path to a Chrome/Edge executable.
- `QA_BASE_URL` — target server, default `http://localhost:3000`.
- `QA_OUT_DIR` — screenshot directory, default the OS temp folder.

The suite checks every page status, project filtering, the lab terminal and
architecture explorer, contact form validation and draft state, mobile
navigation, mobile overflow on every route, internal anchors, and captures
screenshots. The deliberate request to `/work/does-not-exist` is expected to
return HTTP 404 and log one resource error.

## Content and honesty rules

- Six projects from the original portfolio have screenshots and reported stacks.
- The confirmed tooling profile includes SQL, SQLite, MySQL, PostgreSQL, NoSQL, Git, GitHub, Docker, Postman, Vercel, and npm. Project stacks only include tools documented for that project.
- Projects named in the current brief but without verified source material are
  listed in the inventory and marked for input.
- Live URLs, repository URLs, employment history, social profiles, and outcome
  metrics were **not** provided. The interface marks these as unavailable rather
  than inventing them.
- `docs/AUDIT-001.md` records the source-site audit and the gaps that need owner
  input before launch.

## Deployment (Phase 1)

Deploy `frontend/` as the project root on Vercel (or any Node host that supports
Next.js):

1. Set the project root directory to `frontend`.
2. Set `NEXT_PUBLIC_SITE_URL` to the production domain.
3. Build with `npm run build`; serve with `npm run start`.

The site is fully static at request time except for Next.js image optimization.
