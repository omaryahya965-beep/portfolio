# Omar Yahya: portfolio

The source of [omaryahya.vercel.app](https://omaryahya.vercel.app): a bilingual portfolio (English and Arabic, light and dark) with five case studies, and the small API behind its contact form.

| Folder | What it is | Built with |
| --- | --- | --- |
| [`frontend/`](frontend) | The website | Next.js 15 (App Router), React 19, TypeScript, CSS |
| [`backend/`](backend) | Stores contact messages | Django 5.2, Django REST Framework, PostgreSQL |
| [`docs/`](docs/ASSETS.md) | How to replace photos and add events, galleries and videos | |

## Run it

You need Node.js 20 or newer.

```bash
cd frontend
npm ci
npm run dev          # http://localhost:3000
```

The site works without the API. Only sending a contact message needs it, together with Python 3.12 or newer:

```bash
cd backend
python -m venv venv
venv\Scripts\activate            # Windows. macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
copy .env.example .env           # Windows. macOS/Linux: cp .env.example .env
python manage.py migrate
python manage.py runserver       # http://127.0.0.1:8000
```

Locally, messages go to an SQLite file. A `DATABASE_URL` in `.env` is ignored, so local commands cannot reach live data by accident.

## Change the content

All text lives in `frontend/content/`. Every string has an `en` and an `ar` version, and the build fails if one is missing.

| To change | Edit |
| --- | --- |
| Name, email, availability, resume, social links, education, About text | `content/profile.ts` |
| Skills | `content/skills.ts` |
| Experience and training | `content/experience.ts` |
| Recognition | `content/recognition.ts` |
| Events, their photos and captions | `content/events.ts` |
| Opening sentences and principles on the home page | `content/home.ts` |
| Page titles and search descriptions | `content/pages.ts` |
| Buttons, labels, form messages | `content/ui.ts` |
| A case study | `content/projects/<project>.ts` |
| Coursework and early projects | `content/projects/archive.ts` |

**Add a project**

1. Copy an existing file in `content/projects/` and change its `slug`, text, links and images. A case study is a list of sections, and each section is a list of blocks. `content/types.ts` lists them all.
2. Add a colour for its `tone` in `styles/tokens.css`.
3. Add it to the list in `content/projects/index.ts`. The order there is the order on the site. The page, Arabic version, sitemap entry and links are created from it.
4. Add a panel in `components/home/work.tsx` if the project should appear on the home page.
5. Redraw the share cards (below).

**Update the resume:** put the new PDF in `frontend/public/resume/` under the same name, `Omar_Yahya_Resume.pdf`.

**Replace photos, manage galleries:** see [`docs/ASSETS.md`](docs/ASSETS.md).

**Share cards** (the images shown when a link is posted) are drawn from the real pages. Redraw them after changing a title, summary, portrait or cover image:

```bash
npx playwright install chromium            # once
npm run build && npm run start             # in one terminal
npm run og                                 # in another
```

**Wording rules.** A prototype is called a prototype, participation is never written as a win, and SALEEM's timings are always labelled as simulated benchmarks. Grades and phone numbers stay off the site.

## How the frontend is organised

```
app/(en)/  app/ar/     English and Arabic routes. Each one renders a view with a locale
app/api/contact/       Checks and forwards contact messages
components/views/      One component per page
components/home/       Home page parts
components/case/       Case-study blocks
components/gallery/    Image viewer for screenshots and events
components/site/       Header, footer and other shared parts
content/               All text and data, in both languages
lib/                   Locale, metadata, contact rules, rate limit, step-by-step page loading
public/                Images, fonts, videos, share cards and the resume
styles/                Colours and sizes in tokens.css, and one file per area
tests/                 Unit (Vitest) and browser (Playwright, axe) tests
```

## Test it

From `frontend/`:

```bash
npm run typecheck
npm run lint
npm test                 # content, photo approval and contact rules
npm run build
npm run test:e2e         # every page in both languages, themes and several widths. Needs the build
```

Browser tests point the contact form at a closed port, so they never send a real message. To repeat the phone tests in Safari's engine, run `npx playwright install webkit` once, then set `WEBKIT=1`. This emulates an iPhone and does not replace a real one.

From `backend/`. Tests always use SQLite in memory:

```bash
python manage.py test
```

## Deploy

Both folders are separate Vercel projects, and `main` deploys both.

| Project | Variable | Value |
| --- | --- | --- |
| Frontend | `CONTACT_API_URL` | Address of the deployed API. `NEXT_PUBLIC_API_URL` still works as a fallback |
| Backend | `DATABASE_URL` | PostgreSQL connection string |
| Backend | `SECRET_KEY` | A random value of at least 50 characters |
| Backend | `ALLOWED_HOSTS` | The API's exact host name, without wildcards |
| Backend | `DEBUG` | `False` |

Set these in Vercel, never in a file. The backend refuses to start when one is missing or unsafe. Deploy it first when both change. If the domain changes, update `site.url` in `content/profile.ts`.

## Security

- The API has one public endpoint, `POST /api/contact/`. It never returns stored data. Messages are read in the Django admin.
- The website checks each message, drops obvious spam and limits every address to 5 messages in 10 minutes. The limit is kept per server instance, so a firewall rule on the API adds a second one.
- Visitors see a success message only after Django confirms that the message is stored. If anything fails, their text stays in the form and the email address is offered instead.
- Browsers may call the API only from the website's own address. CORS is open only when `DEBUG=True`.
