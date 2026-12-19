# Kidney Health Education Guide — Deployment & Operations

Live route: `/guide` (`src/app/guide/page.tsx`)
Checkout book ID: `kidney-health-education-guide` — KSh 1,499, digital PDF only (`deliveryFee: 0`).

## 1. What was built
- `src/app/guide/page.tsx` — full landing page (announcement bar, single sticky guide nav, hero, problem/awareness, about, 8 modules, differentiators, 7-item toolkit, audiences, author, pricing, FAQ, final CTA, share/contact).
- `src/components/guide/BookMockup.tsx` — real cover art (`/guide/display.jpeg` hero, `/guide/cover.jpeg` compact) via `next/image`, with soft shadow, page-stack effect and floating badges.
- `src/components/guide/GuideNav.tsx` — the single sticky nav on `/guide` (site links + anchors + mobile menu + CTA). Global `Navbar` and `YouTubeBanner` render nothing on `/guide`, so only one nav ever appears.
- `src/components/guide/GuideBuy.tsx` — digital-only M-Pesa STK checkout (loading/error states, polling, redirects to `/checkout/success` on confirmed payment, WhatsApp fallback, dataLayer events).
- `src/app/checkout/success/page.tsx` — server-verified payment confirmation page (receipt summary, PDF download for softcopy, delivery steps for hardcopy, pending-polling and failed states; noindex).
- `src/components/guide/FaqAccordion.tsx` + `faqs.ts` — accessible FAQ (button + aria-expanded/controls).
- `src/components/guide/` is reusable on any future product page.
- SEO: title, description, keywords, canonical `/guide`, Open Graph, Twitter, `Book` + `FAQPage` + `BreadcrumbList` JSON-LD. Sitemap includes `/guide`.
- Conversion: CTAs above the fold + after every section, `data-analytics` hooks, `dataLayer` pushes (`guide_checkout_started`, `guide_purchase_completed`, `guide_purchase_failed`, `guide_download_started`).

## 2. Payment integration (Daraja STK — already wired)
Flow reuses the existing, audited stack — no secrets in the browser:
1. Browser `POST /api/mpesa/stk` with `{ bookId: "kidney-health-education-guide", format: "soft", phone }`.
2. Server (`src/app/api/mpesa/stk/route.ts`) validates phone via `normalisePhone()`, loads price from `data/db.json`, calls `initiateStkPush()` (`src/lib/mpesa.ts`).
3. Safaricom `POST /api/mpesa/callback` flips order `pending → paid` (Postgres first, JSON fallback; "paid" always wins over a late/out-of-order result).
4. The checkout polls `GET /api/mpesa/status?orderId=…`; if a callback is lost, that endpoint reconciles the pending order via Daraja's STK Push Query. On `paid`, the buyer is redirected to **`/checkout/success?orderId=…&phone=…`** — the confirmation page with receipt summary and download button (the page re-verifies the order server-side and requires the phone to match; `/checkout` is noindex/robots-disallowed).
5. `GET /api/books/download?orderId=…&phone=…` verifies paid + phone match, then streams the PDF uploaded in Admin → Books.

Required env (Vercel → Settings → Environment Variables):
```
NEXT_PUBLIC_SITE_URL=https://edkimemia.co.ke
MPESA_ENV=production
MPESA_CONSUMER_KEY=
MPESA_CONSUMER_SECRET=
MPESA_PASSKEY=
MPESA_SHORTCODE=7837109
MPESA_TILL=1781595            # optional; when set uses CustomerBuyGoodsOnline
MPESA_CALLBACK_URL=https://www.edkimemia.co.ke/api/mpesa/callback
```
Without these, checkout returns a clear 503 and points buyers to WhatsApp — never a silent failure.

## 3. Go-live checklist
1. `npm install && npm run build` passes (verified).
2. Admin → Books → `kidney-health-education-guide` → upload the final PDF into **PDF file** (`pdfUrl` / book file store). Test download with a sandbox TILL payment.
3. Make a KSh 1,499 test STK push to your own Safaricom line; confirm prompt, callback, `paid` status in Admin → Orders, and download link works.
4. Set `MPESA_ENV=production` + production shortcode/passkey for live sales.
5. Point DNS to Vercel, confirm `https://edkimemia.co.ke/guide` loads, sitemap includes `/guide`.
6. Connect GA4/GTM: `guide_*` events are already in `dataLayer` — just create triggers.

## 4. Content & compliance notes
- Author is stated as **Registered Clinical Officer with a nephrology focus** (no specialist-physician title claimed).
- No testimonials, sales figures, awards, endorsements, scarcity timers, or cure/prevention claims are on the page.
- Medical disclaimer appears in pricing, FAQ, contact toolkit, and the global footer.
- Institutional/bulk sales route through `/contact` for manual invoicing.
- WhatsApp: `https://wa.me/254729396174` throughout; float button has a guide-specific message.

## 5. Performance & accessibility
- No stock photography; pure CSS mockup + inline SVG kills LCP weight. Below-fold content is static HTML.
- Semantic headings (single `h1`), labelled form, keyboard-operable accordion, focus-visible styles from `globals.css`, `prefers-reduced-motion` disables float/fade animations.
- Colour pairs (navy/white, teal/white, gold/navy) meet WCAG AA for text.
