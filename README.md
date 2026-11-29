# Eddie Mich — Portfolio

A premium, dark, engineering-focused portfolio for **Eddie Mich**, built as a
static-first Next.js application. Phase 1 is frontend only; the Django REST API
and PostgreSQL database are planned for Phase 2.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript (strict)
- Tailwind CSS 4
- Lucide icons
- No animation framework — reveals and menu transitions are CSS + IntersectionObserver

## Project structure

```text
.
├── frontend/                 # Phase 1 application
│   ├── public/               # Optimized project images, brand mark, OG image
│   ├── scripts/              # Image optimization and browser QA
│   └── src/
│       ├── app/              # Routes, metadata, sitemap, robots, error states
│       ├── components/       # layout, sections, projects, ui
│       ├── data/             # Typed content (project/profile/skill/experience)
│       ├── hooks/            # Recruiter/client mode provider
│       ├── lib/              # Content adapter, validation, utilities
│       └── types/            # Shared TypeScript contracts
├── docs/                     # Audit and review notes
└── src/                      # Legacy static portfolio (reference only)
```

The content layer (`src/lib/content.ts`) is async even though it currently reads
local data. That lets Phase 2 replace the function bodies with Django API calls
without changing page or component contracts.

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

The suite checks navigation, mode switching, the terminal, the architecture
explorer, form validation and draft state, project filtering, the 404 page,
mobile navigation, internal anchors, and captures screenshots. The deliberate
request to `/projects/does-not-exist` is expected to return HTTP 404 and to log
one resource error.

## Content and honesty rules

- Project information comes from the original portfolio: six projects with
  screenshots and one-line summaries.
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

## Legacy files

`src/` still contains the original static HTML portfolio and its unoptimized
images. It is kept as a reference and is not part of the build. The root
`node_modules/` is still tracked from the original repository history; removing
it from Git is a separate cleanup step that does not affect this application.
