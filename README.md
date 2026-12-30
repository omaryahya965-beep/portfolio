# Omar Yahya — Portfolio

Personal portfolio website of Omar Yahya, a Computer Engineering student at Birzeit University. This is a monorepo containing both the public-facing site and its contact-form API.

- **Live site:** https://omaryahya.vercel.app
- **Frontend:** [`frontend/`](frontend) — Next.js (App Router) + TypeScript + Tailwind CSS
- **Backend:** [`backend/`](backend) — Django + Django REST Framework, PostgreSQL (Neon)

## Project Structure

```
.
├── frontend/   Next.js site (pages, components, styles, static assets)
└── backend/    Django REST API (currently just the contact form endpoint)
```

## Frontend

### Setup

```bash
cd frontend
npm install
npm run dev                  # http://localhost:3000
```

### Tech stack

React, Next.js, TypeScript, Tailwind CSS, Radix UI / shadcn components, lucide-react icons.

## Backend

### Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows (use `source venv/bin/activate` on macOS/Linux)
pip install -r requirements.txt
copy .env.example .env       # Windows (use `cp` on macOS/Linux)
python manage.py migrate
python manage.py runserver   # http://127.0.0.1:8000
```

Local work and tests use SQLite. Production uses [Neon](https://neon.tech) (serverless PostgreSQL) and refuses to start without `SECRET_KEY`, `ALLOWED_HOSTS` and `DATABASE_URL`. A `DATABASE_URL` in `.env` is ignored, so local commands cannot reach the live data by accident.

```bash
python manage.py test
```

### API

| Method | Endpoint         | Description                                   |
| ------ | ---------------- | ---------------------------------------------- |
| `POST` | `/api/contact/`  | Saves a contact-form submission (`name`, `email`, `message`). |

The API only accepts messages. They are read in the Django admin.

### Tech stack

Django, Django REST Framework, PostgreSQL (via `dj-database-url` + `psycopg2`), `django-cors-headers`.

## Notes

- CORS is open only when `DEBUG=True`. Production accepts the origins in `CORS_ALLOWED_ORIGINS`.
