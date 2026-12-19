# ED KIMEMIA — Advancing Kidney Health Through Knowledge and Evidence

Personal professional website for **ED Kimemia**: clinical nephrology, kidney health, chronic disease
management and medical education. Domain: **https://edkimemia.co.ke**

> A personal educational platform — not a hospital, clinic, consultancy or software service.
> Medical content is evidence-based, referenced and educational. No patient data is published.

## Stack

- **Next.js 14 (App Router) + TypeScript** — SSR + static generation where appropriate
- **Tailwind CSS** — navy `#142D40`, teal `#168C89`, mist `#F4F7F8`; Manrope headings + Inter body
- **Zero-infrastructure content store** — JSON file in `/data/db.json` by default
- **PostgreSQL (optional)** — used only when `DATABASE_URL` is set; otherwise the JSON store is used
- **Secure admin** — password + signed HttpOnly cookie, no external auth service

## Pages

| Route | Purpose |
|---|---|
| `/` | Hero, intro, interests, featured topics, education, latest articles, research, journey, socials, contact CTA |
| `/about` | Biography, academic background, clinical training, experience, research interests (placeholders where unverified) |
| `/kidney-health` | CKD, AKI, hypertension, diabetes, dialysis, kidney function tests, prevention |
| `/medical-education` | Lessons, clinical pearls, case discussions, learning resources |
| `/chronic-diseases` | Hypertension, diabetes, cardiovascular-kidney-metabolic health |
| `/research` | Academic portfolio — verified publications only |
| `/books` | Authored books by ED Kimemia — covers, KSh pricing, M-Pesa STK checkout |
| `/consult` | One-to-one educational consultation booking via WhatsApp |
| `/articles` | Searchable + categorised library |
| `/articles/[slug]` | Individual article with references, video embed, JSON-LD, disclaimer |
| `/contact` | Secure form (honeypot + rate limiting) |
| `/admin` | CMS dashboard: articles, categories, publications, biography, SEO, image uploads, drafts/published/archived |

## Quick start

```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD + ADMIN_SECRET (min 32 chars)
npm run seed                 # (re)writes data/db.json with starter content
npm run dev                  # http://localhost:3000
```

Admin: visit `/admin` and sign in with `ADMIN_PASSWORD`.

## Environment variables

| Name | Required | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | Canonical URL, sitemap, OG. Default `https://edkimemia.co.ke` |
| `ADMIN_PASSWORD` | yes | Admin login password |
| `ADMIN_SECRET` | yes | Min-32-char secret signing the admin session cookie |
| `DATABASE_URL` | no | Enables PostgreSQL persistence (`site_store` table, auto-created) |
| `PGSSL` | no | Set `disable` for local Postgres without TLS |
| `SMTP_HOST/PORT/USER/PASS`, `CONTACT_TO` | no | Contact forwarding; without these, messages are stored in `data/messages.json` |

## Database setup (PostgreSQL — optional)

The site runs fully without a database. To enable Postgres (e.g. multi-instance production):

```bash
# 1. Create database, then:
DATABASE_URL=postgresql://user:password@host:5432/edkimemia npm run dev
```

On first write the app auto-creates:

```sql
CREATE TABLE IF NOT EXISTS site_store (
  id TEXT PRIMARY KEY,
  payload JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

Content saves go to Postgres **and** the local JSON file (JSON remains as fallback/cache).

## Content management (`/admin`)

- **Articles** — create/edit, categories, tags, status (draft/published/archived), featured flag, cover image URL, YouTube/MP4 embed, SEO title/description, references, markdown-lite body (`##` headings, `-` bullets)
- **Categories** — add/rename/remove topic categories
- **Publications** — add works; tick *verified* only with DOI/journal record
- **Books** — your authored books; mark *published* only once confirmed (ISBN/publisher record), otherwise *forthcoming*. Set softcopy (KSh 499), hardcopy (KSh 999) and delivery (KSh 300) prices; cover images live in `public/books/`
- **Consult page** (`/consult`) — WhatsApp booking (0729 396 174) + floating WhatsApp button site-wide

## Book sales & M-Pesa (Daraja STK push)

- Prices: softcopy **KSh 499** (digital delivery arranged after payment), hardcopy **KSh 999 + KSh 300 delivery** (name + location collected at checkout).
- Buyer enters Safaricom number → `POST /api/mpesa/stk` sends STK prompt → buyer enters PIN → Safaricom calls `POST /api/mpesa/callback` → order flips `pending` → `paid` (receipt stored). The checkout polls `GET /api/mpesa/status`; as soon as it reports `paid`, the buyer is redirected to **`/checkout/success?orderId=…&phone=…`** — a server-verified confirmation page showing the receipt details and (softcopy) the PDF download, or (hardcopy) delivery next steps. If a callback is ever lost, the status endpoint reconciles the pending order directly with Daraja's STK Push Query. `/checkout` is `noindex` + disallowed in robots.txt.
- Setup: create an app at https://developer.safaricom.co.ke (sandbox first), then set `MPESA_ENV`, `MPESA_CONSUMER_KEY`, `MPESA_CONSUMER_SECRET`, `MPESA_PASSKEY`, `MPESA_SHORTCODE`, `MPESA_CALLBACK_URL=https://www.edkimemia.co.ke/api/mpesa/callback`.
- Without credentials the checkout returns a clear message directing buyers to WhatsApp — no silent failures. Use `MPESA_ENV=production` + production shortcode/passkey for live sales.
- **Biography** — name, tagline, intro, long bio, research interests (placeholders stay clearly marked until verified)
- **SEO** — site name, tagline, default description, canonical URL
- **Media** — upload images (5 MB max) → `/public/uploads`, paste URL into articles

## Contact form

- `POST /api/contact` — validates name/email/message, honeypot field `website`, 5 msgs / 10 min per IP, stores to `data/messages.json` (or logs for SMTP wiring)

## SEO & credibility

- Per-page metadata, OG + Twitter cards, canonical base, `sitemap.xml` + `robots.txt` (admin/API disallowed)
- `Person` JSON-LD site-wide, `Article` JSON-LD per article
- Keyword targeting: ED Kimemia, kidney health Kenya, nephrology education, CKD education, hypertension/diabetes kidney content, nephrology resources Africa
- Medical disclaimer on clinical surfaces; no qualifications or publications fabricated — unverified items are explicit placeholders

## Deployment (Vercel recommended)

```bash
npm run build
```

1. Push to GitHub, import into Vercel
2. Set env: `NEXT_PUBLIC_SITE_URL=https://edkimemia.co.ke`, `ADMIN_PASSWORD`, `ADMIN_SECRET`
3. Optional: `DATABASE_URL` for Postgres persistence (else file store; note: Vercel's filesystem is ephemeral — set `DATABASE_URL` or a persistent volume for durable CMS writes in production)
4. Point DNS `edkimemia.co.ke` → deployment, enable HTTPS

Other hosts (Netlify render, VPS with `next start`) work identically — see `next.config.mjs`.

## Project structure

```
src/app/            pages + API routes (contact, admin session/content/upload, sitemap, robots)
src/components/    Navbar, Footer, ui (Container/SectionHeading/ButtonLink/Badge/Disclaimer), cards
src/lib/           types, store (JSON+Postgres switch), postgres, auth, content (queries + JSON-LD)
src/app/admin/     CMS dashboard (client)
data/db.json       content store (seeded)
public/uploads/    admin image uploads
scripts/seed.mjs   starter content seeder
```

## Notes for the owner

- Brand imagery is live: `public/logo.png` (gold EK monogram — header, footer, auto favicon via `src/app/icon.png`), `public/image.png` (professional portrait — homepage hero + About), `public/shelf.jpg` (authored-books shelf banner on `/books`)
- Replace the `[placeholder]` biography/training entries with verified facts only
- Replace the dialysis article's sample video embed with a preferred teaching video via `/admin`
