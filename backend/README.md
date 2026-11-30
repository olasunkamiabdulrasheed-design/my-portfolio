# Eddie Mich Portfolio — Backend API

Django + Django REST Framework + PostgreSQL backend for the portfolio. Content
is managed through Django Admin; the Next.js frontend reads it over a versioned
JSON API.

## Stack

- Python 3.13
- Django 5.2 (LTS)
- Django REST Framework
- PostgreSQL (production) / SQLite (local default)
- WhiteNoise for static files
- Gunicorn for the production server

## Structure

```text
backend/
├── config/                 # settings, URLs, WSGI/ASGI
├── apps/
│   ├── core/               # pagination, error envelope, seed command
│   ├── projects/           # Project, Category, Technology, ProjectLink
│   ├── profile/            # Profile, Skill, Experience
│   └── inquiries/          # Inquiry (contact submissions)
├── requirements.txt
├── build.sh                # Render build script
├── .env.example
└── manage.py
```

## Local setup

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate    macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt

cp .env.example .env        # edit if needed; SQLite is used when DATABASE_URL is empty
python manage.py migrate
python manage.py seed_portfolio   # optional: load verified starting content
python manage.py createsuperuser
python manage.py runserver
```

The API runs at `http://localhost:8000/api/v1/`, admin at
`http://localhost:8000/admin/`, and health at `http://localhost:8000/health/`.

## Environment variables

| Variable | Purpose |
|---|---|
| `DJANGO_SECRET_KEY` | Required in production |
| `DJANGO_DEBUG` | `True` locally, `False` in production |
| `DJANGO_ALLOWED_HOSTS` | Comma-separated hosts |
| `DATABASE_URL` | PostgreSQL URL; omit for SQLite locally |
| `CORS_ALLOWED_ORIGINS` | Frontend origins allowed to call the API |
| `CSRF_TRUSTED_ORIGINS` | Trusted origins for admin/CSRF |
| `INQUIRY_THROTTLE_RATE` | Throttle for contact submissions (default `10/hour`) |
| `DJANGO_SECURE_SSL_REDIRECT` | Force HTTPS in production (default `True` when DEBUG is off) |

No secrets are committed. Only `.env.example` is tracked.

## API endpoints

All endpoints are under `/api/v1/`.

| Method | Path | Notes |
|---|---|---|
| GET | `/profile/` | Singleton profile |
| GET | `/skills/` | All skills (filter `?category=`) |
| GET | `/experience/` | All experience entries |
| GET | `/projects/` | Paginated published projects |
| GET | `/projects/{slug}/` | Published project detail |
| GET | `/categories/` | Categories with project counts |
| GET | `/technologies/` | Technologies (filter `?group=`) |
| POST | `/inquiries/` | Contact submissions (write only) |

Project list supports `?search=`, `?featured=true`, `?category=<slug>`,
`?status=`, `?ordering=`, and `?page=`.

Only `published` projects are visible publicly. Inquiries are never exposed
through a public read endpoint.

## Django Admin

Manage projects, categories, technologies, skills, profile, experience, and
inquiries at `/admin/`. Projects support inline additional links and image
uploads. Inquiries are read-only in admin except for their status.

## Seed content

`python manage.py seed_portfolio` is idempotent. It writes the six verified
projects (published), the eleven named-but-unverified projects (unpublished
drafts so nothing is lost), the confirmed technology/skill profile, and the
profile record. It does not invent links or employment history.

## Tests

```bash
python manage.py test
```

Covers published-only visibility, slug lookup, filtering, search, profile and
skills endpoints, valid/invalid inquiries, the honeypot, and the fact that
inquiries cannot be listed publicly.

## Deployment on Render

The repository root includes `render.yaml`, a Render Blueprint that provisions:

- a free PostgreSQL database,
- a Python web service rooted at `backend/`,
- a generated `DJANGO_SECRET_KEY`,
- the database connection string injected as `DATABASE_URL`.

Steps:

1. Push the repository to GitHub.
2. In Render, create a new Blueprint and point it at the repo.
3. After the first deploy, open the service environment and set:
   - `CORS_ALLOWED_ORIGINS` = your frontend origin (e.g. `https://eddieportfolio.vercel.app`)
   - `CSRF_TRUSTED_ORIGINS` = the same origin(s)
4. Run `python manage.py seed_portfolio` and `python manage.py createsuperuser`
   once from the Render shell.
5. Verify `https://<service>.onrender.com/health/` and `/api/v1/projects/`.
6. Set the frontend's `NEXT_PUBLIC_API_URL` to
   `https://<service>.onrender.com/api/v1` and redeploy the frontend.

### Media storage

Render's disk is ephemeral. Uploaded project images will be lost on redeploy
unless you attach a persistent disk or (recommended) configure object storage
such as Cloudinary or S3 via `django-storages`. The current build stores media
on local disk for development. Treat production image uploads as an open item
until object storage is configured.

## Security notes

- `DEBUG=False` enables HTTPS redirect, secure cookies, HSTS, and nosniff.
- CSRF and CORS origins are environment driven.
- Contact submissions are validated, throttle-limited, and protected by a
  honeypot field.
- Uploaded images are validated by extension; normalise/limit sizes at the
  storage layer in production.
