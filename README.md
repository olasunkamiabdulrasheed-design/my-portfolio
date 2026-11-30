# Eddie Mich — Portfolio

A full-stack portfolio for **Eddie Mich**: a Next.js frontend backed by a Django
REST API and PostgreSQL, with content managed through Django Admin.

- Frontend: [frontend/](frontend/) — Next.js 16, React 19, TypeScript, Tailwind CSS 4
- Backend: [backend/](backend/) — Django 5.2, Django REST Framework, PostgreSQL
- Legacy: [src/](src/) — the original static portfolio, preserved as reference

## Features

- Multi-page portfolio: home, about, skills, experience, work, case studies,
  services, engineering lab, and contact.
- Projects, profile, skills, and experience are served by the Django API with a
  typed frontend API layer and a local-content fallback.
- Contact form saves inquiries to PostgreSQL; success is shown only after the
  backend confirms the write.
- Django Admin for managing all content without touching source code.
- Recruiter/client view modes, interactive terminal, and architecture explorer.
- Static-first rendering with ISR (60s revalidation), metadata, sitemap, robots,
  JSON-LD, reduced-motion support, and accessible navigation.

## Project structure

```text
.
├── backend/                  # Django REST API
│   ├── config/               # settings, URLs, WSGI/ASGI
│   ├── apps/
│   │   ├── core/             # pagination, errors, seed command
│   │   ├── projects/         # Project, Category, Technology, ProjectLink
│   │   ├── profile/          # Profile, Skill, Experience
│   │   └── inquiries/        # Inquiry (contact submissions)
│   ├── requirements.txt
│   └── README.md
├── frontend/                 # Next.js application
│   ├── public/               # Optimized images, brand mark, OG image
│   ├── scripts/              # Image optimization and browser QA
│   └── src/
│       ├── app/              # Routes, metadata, sitemap, robots, error states
│       ├── components/       # layout, sections, projects, ui
│       ├── data/             # Typed local fallback content
│       ├── hooks/            # Recruiter/client mode provider
│       ├── lib/              # API layer, content adapter, validation
│       └── types/            # Shared TypeScript contracts
├── docs/                     # Audit and review notes
├── render.yaml               # Render Blueprint (API + PostgreSQL)
└── src/                      # Legacy static portfolio (reference only)
```

## Local setup

### Backend

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py seed_portfolio      # optional verified starting content
python manage.py createsuperuser
python manage.py runserver           # http://localhost:8000
```

See [backend/README.md](backend/README.md) for endpoints, admin, tests, and
deployment details.

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# set NEXT_PUBLIC_API_URL=http://localhost:8000/api/v1
npm run dev                          # http://localhost:3000
```

If `NEXT_PUBLIC_API_URL` is unset or the API is unreachable, the frontend falls
back to the typed local content in `src/data/` and the contact form switches to a
clearly labelled mailto draft — it never shows a fake success message.

### Available frontend scripts

| Script | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript without emitting |
| `npm run qa` | Browser QA suite against a running server |
| `npm run optimize:images` | Regenerate WebP assets and the image manifest |

## Environment

**Frontend**

- `NEXT_PUBLIC_SITE_URL` — canonical URLs, Open Graph, `sitemap.xml`, `robots.txt`.
- `NEXT_PUBLIC_API_URL` — Django API base, e.g. `http://localhost:8000/api/v1`.

**Backend** — see `backend/.env.example`. At minimum set `DJANGO_SECRET_KEY`,
`DJANGO_DEBUG=False`, `DJANGO_ALLOWED_HOSTS`, `DATABASE_URL`, and the CORS/CSRF
origins in production. No real secrets are tracked.

## Testing

Backend:

```bash
cd backend
python manage.py check
python manage.py test
```

Frontend:

```bash
cd frontend
npm run typecheck
npm run lint
npm run build
```

End-to-end integration was verified with the Django server running and the
frontend built against it: projects, skills, about, and the contact submission
(including focus management and the success state) all work with no console
errors.

## Deployment

Deployment order:

1. Deploy the backend to Render using [render.yaml](render.yaml).
2. Run migrations, seed content, and create the admin user.
3. Set the frontend `NEXT_PUBLIC_API_URL` to the Render API URL.
4. Deploy the frontend to Vercel with the `frontend` directory as the root.
5. Verify the live API, admin, project pages, images, and contact form.

Actual deployment requires account access and credentials; see the backend
README for the exact remaining steps.

## Content and honesty rules

- Six projects from the original portfolio have screenshots and reported stacks.
- Projects named in the brief but without verified source material are stored as
  unpublished drafts in the backend and listed in the `/work` inventory. No
  description, stack, role, URL, client, or outcome is invented.
- Live URLs, repository URLs, employment history, and social profiles that were
  not provided remain marked as unavailable.
- `docs/AUDIT-001.md` records the source audit; `docs/REVIEW-001.md` holds the
  frontend review rubric.
