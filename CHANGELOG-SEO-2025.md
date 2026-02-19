# SEO & URL restructure changelog

---

## 2025-02 — Trailing slash, fonts, EEAT (odissea-events.ro)

### Summary
- **Trailing slash**: Non-trailing URLs redirect to trailing (301 in production; dev/preview via Astro redirects + Vite plugin). Assets and special paths excluded.
- **Font paths**: Removed `/public/fonts/` usage; fonts loaded from `/fonts/` via `src/styles/fonts.css` to eliminate Vite warnings.
- **EEAT on /despre-noi/**: New section with stats (300+ evenimente, 214 clienți), professionalism bullets, and CTAs to /contact/ and /galerie/.

### Task 1 — Trailing slash redirects
- **Astro config** `redirects`: explicit 301 from `/contact`, `/despre-noi`, `/resurse`, `/pachete-meniuri`, `/galerie`, `/evenimente`, legal pages, etc., to trailing version.
- **Vercel** `vercel.json`: same list of 301 redirects (no-trailing → trailing) for production.
- **Middleware** `src/middleware.ts`: redirects any non-trailing, non-asset path to trailing, preserves query string; 302 in dev, 301 in production (when middleware runs).
- **Vite plugin** in `astro.config.mjs`: dev-server middleware (enforce: pre) redirects non-trailing to trailing so dev avoids 404; assets, `/_astro/`, extensions, robots/sitemap/favicon excluded.
- **Production**: Vercel adapter emits routes in `.vercel/output/config.json` (301/308 to trailing + filesystem). `npm run build` succeeds; production uses vercel.json + adapter for redirects.

### Task 2 — Font paths (no Vite warnings)
- **Removed** `@import '../../public/fonts/font.css'` from `src/styles/global.css`.
- **Added** `src/styles/fonts.css` with `@font-face` using `url('/fonts/Poppins-*.woff2')` (no `/public/`). `global.css` now `@import './fonts.css'`.
- Preloads in BaseLayout/LegalLayout already use `/fonts/Poppins-Regular.woff2`. No changes there.
- **Result**: No “use /fonts/ instead of /public/fonts/” Vite warnings.

### Task 3 — EEAT section on /despre-noi/
- **New section** “Experiență și încredere” after “Modul nostru de colaborare”:
  - Stats: **300+ evenimente organizate cu succes**, **214 clienți fericiți** (in two cards).
  - Five bullets: planificare pas cu pas, coordonare completă, spațiu interior + aer liber, bucătărie proprie, echipă dedicată.
  - CTAs: “Contactează-ne” → `/contact/`, “Vezi galeria” → `/galerie/` (btn-primary, btn-secondary).
- **Canonical** set to `/despre-noi/`; existing CTA in page updated to `/contact/`.
- Styling: same section padding, rounded-2xl, shadows, royal-blue/gold, existing card style.

### Files changed (this session)
- `astro.config.mjs` — redirects map, Vite plugin `trailingSlashRedirectPlugin`, plugin order.
- `src/middleware.ts` — new; trailing-slash redirect, skip assets/special.
- `vercel.json` — 301 redirects for contact, despre-noi, resurse, pachete-meniuri, galerie, evenimente, legal pages (no-trailing → trailing).
- `src/styles/global.css` — import `./fonts.css` instead of `../../public/fonts/font.css`.
- `src/styles/fonts.css` — new; `@font-face` with `/fonts/` URLs.
- `src/pages/despre-noi.astro` — canonical `/despre-noi/`, EEAT section, CTA link to `/contact/`.
- `scripts/generate-sitemap.js` — ESM (import/fs/path) for `"type": "module"`.

### QA
- **Build**: `npm run build` completes; `dist/sitemap.xml` generated.
- **Production**: Vercel will 301 non-trailing to trailing per vercel.json and adapter config.
- **Dev**: Vite plugin redirects in dev; if a request still hits Astro first, config redirects apply when the route is resolved.
- **Fonts**: No Vite warnings; fonts load from `/fonts/`.
- **/despre-noi/**: EEAT section visible with stats and CTAs.

---

## 2025-02 — Fix regresii: redirect loop, 404 în dev, logo, linkuri interne

### Probleme rezolvate
1. **Redirect loop**: La accesarea `/pachete-meniuri/` apărea pagina albă „Redirecting from /pachete-meniuri/ to /pachete-meniuri/”.
2. **404 în dev**: URL-uri fără slash final (`/pachete-meniuri`, `/contact`, `/resurse`) returnau 404 în loc de redirect.
3. **Logo**: Asigurare că `/images/` și `/fonts/` nu sunt redirecționate (logo și fonturi se încarcă cu 200).

### Modificări

- **astro.config.mjs**
  - **Eliminat** obiectul `redirects` din config. În mod static Astro genera pagini HTML de redirect (meta refresh); pentru unele request-uri cu slash final se servea aceeași pagină → loop.
  - **Plugin Vite**: excludere explicită pentru `/images/` și `/fonts/`; înregistrarea middleware-ului mutată într-un **callback returnat** din `configureServer`, astfel încât rulează după Astro și rămâne primul în stiva de middleware (redirect 302 pentru URL-uri fără slash în dev).
- **src/middleware.ts**
  - Skip explicit pentru `pathname.startsWith('/images/')` și `pathname.startsWith('/fonts/')` ca să nu fie redirecționate niciodată.
- **Linkuri interne (trailing slash)**
  - **Navbar.astro**, **Footer.astro**: toate `href` interne actualizate la formă cu slash final: `/contact/`, `/pachete-meniuri/`, `/galerie/`, `/despre-noi/`, `/resurse/`, `/evenimente/`, pagini legale, subpagini evenimente.
  - **Pagini**: `index.astro`, `404.astro`, `pachete-meniuri.astro`, `resurse.astro`, `politica-confidentialitate.astro`, `gdpr.astro`, `termeni-conditii.astro`, toate paginile de evenimente (breadcrumb + CTA) → linkuri la `/contact/`, `/evenimente/`, `/pachete-meniuri/` cu slash final.
- **vercel.json**
  - Destinațiile redirect-urilor care duceau la URL fără slash au fost actualizate la formă cu slash: de ex. `/meniuri/` → `/pachete-meniuri/`, `/thank-you/` → `/contact/`, `/parteneri/` → `/despre-noi/`.

### Fișiere modificate (această sesiune de fix)
- `astro.config.mjs` — redirects șters; plugin: skip `/images/`, `/fonts/`, callback din `configureServer`.
- `src/middleware.ts` — skip `/images/`, `/fonts/`.
- `src/components/Navbar.astro`, `src/components/Footer.astro` — href-uri cu trailing slash.
- `vercel.json` — destinații cu trailing slash.
- `src/pages/404.astro`, `index.astro`, `pachete-meniuri.astro`, `resurse.astro`, `politica-confidentialitate.astro`, `gdpr.astro`, `termeni-conditii.astro` — linkuri interne.
- `src/pages/evenimente/index.astro` și toate subpaginile de evenimente (nunta-sibiu, botez-sibiu, evenimente-corporate-sibiu, club-edition-sibiu, petreceri-sibiu, revelion-sibiu, evenimente-in-aer-liber-sibiu, evenimente-proprii, revelion-sibiu/2026) — breadcrumb și CTA cu trailing slash.

### QA (după fix)
- **Dev**: `/pachete-meniuri`, `/contact`, `/resurse` → 302 către versiunea cu slash; `/pachete-meniuri/` → 200 (conținut real); logo `/images/logos/logo-odissea-banner.webp` → 200.
- **Build**: `npm run build` reușește.
- **Preview**: `/pachete-meniuri/` și logo → 200; redirecturile fără-slash → trailing sunt aplicate în producție prin `vercel.json`.

---

## 2025-02 — GTM unic, Consent Mode v2, persistență consent

### A. Instalări unice
- **Un singur GTM** pe site: container `GTM-PM96VHX9` (doar în `BaseLayout.astro`). Nu există GA4 prin `gtag/js?id=G-...`, alt container GTM, Meta Pixel, TikTok Pixel sau Microsoft Clarity instalate direct în temă; toate pot fi gestionate din GTM dacă e cazul.

### B. Consent default în &lt;head&gt; înainte de GTM
- În `BaseLayout.astro`, deasupra snippet-ului GTM, a fost pus un singur bloc de consent default:
  - `gtag('consent', 'default', { ad_storage: 'denied', analytics_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', functionality_storage: 'granted', security_storage: 'granted', wait_for_update: 1500 });`
  - Eliminată logica EEA/non-EEA care seta implicit „granted” pentru non-EEA; acum default-ul este „denied” până la alegerea utilizatorului.

### C. Banner: Accept / Refuz + event în dataLayer
- La click pe **Accept** (banner) sau **Acceptă Tot** (overlay): se apelează `gtag('consent', 'update', { ad_storage, analytics_storage, ad_user_data, ad_personalization: 'granted' })` apoi `dataLayer.push({ event: 'cookie_consent_update' });`
- La click pe **Refuz**: `gtag('consent', 'update', { ... toate 'denied' })` + `dataLayer.push({ event: 'cookie_consent_update' });`
- La **Salvează Preferințele** (setări custom): `gtag('consent', 'update', ...)` în funcție de performanță/marketing + `dataLayer.push({ event: 'cookie_consent_update' });`
- Eliminat `updateConsentMode` și console.log; butoanele folosesc direct snippet-urile de mai sus.

### D. Persistență consent la page load
- În `<head>`, imediat după consent default și **înainte** de încărcarea GTM, se citește `localStorage` (cookieConsent, performanceCookies, marketingCookies) și se apelează `gtag('consent', 'update', ...)` cu valorile salvate (accepted → toate granted; rejected → toate denied; custom → după preferințe). Astfel, pe fiecare page load consent-ul este restabilit devreme și GTM vede starea corectă; nu mai revine la „denied” pe paginile următoare.

### Fișiere modificate
- **src/layouts/BaseLayout.astro** — Consent default (snippet exact cerut), bloc de persistență consent în head, comentariu GTM unic.
- **src/components/CookieConsent.astro** — Butoane Accept / Refuz / Acceptă Tot / Salvează Preferințele: `gtag('consent','update', ...)` + `dataLayer.push({ event: 'cookie_consent_update' });` link „Află mai multe” → `/politica-cookies/`.

---

## Summary (original)

- **Sitemap**: Single `/sitemap.xml` only (no index/shards).
- **Robots.txt**: Allows `/_astro/` and images; Googlebot-Image no longer blocked; one Sitemap line.
- **Preload**: One font preload (Poppins-Regular), `crossorigin`, `font-display: swap` in CSS.
- **URLs**: New canonical event slugs with `-sibiu`; 301 redirects from old URLs; canonicals and internal links updated.
- **Galerie**: One CollectionPage + Organization JSON-LD (no per-image blocks).
- **Legal pages**: Single H1 per page (extra H1s demoted to H2).

---

## 1) Sitemap – single file

- **Removed** `@astrojs/sitemap` from `astro.config.mjs` (no more sitemap-index.xml / sitemap-0.xml).
- **Added** `scripts/generate-sitemap.js`: writes `dist/sitemap.xml` after build with all canonical URLs (trailing slash) and `<lastmod>`.
- **Build**: `package.json` script is `"build": "astro build && node scripts/generate-sitemap.js"`.
- **robots.txt**: References only `Sitemap: https://odissea-events.ro/sitemap.xml`.

**Config**: `astro.config.mjs` – removed sitemap integration; added `trailingSlash: 'always'`.

---

## 2) Robots.txt

- **Allow** `/_astro/` and keep `Allow: /images/`, `/fonts/`, etc. (no block on assets).
- **Googlebot-Image**: Removed blanket `Disallow: /`; only private paths disallowed (`/admin/`, `/private/`, `/api/`).
- **Sitemap**: Single line `Sitemap: https://odissea-events.ro/sitemap.xml`.

**File**: `public/robots.txt`.

---

## 3) Preload fonts

- **BaseLayout.astro** & **LegalLayout.astro**: One preload only – `Poppins-Regular.woff2`, `crossorigin="anonymous"`.
- **public/fonts/font.css**: Already uses `font-display: swap` for Regular/SemiBold/Bold; no change.

**Files**: `src/layouts/BaseLayout.astro`, `src/layouts/LegalLayout.astro`.

---

## 4) URL slug restructure + redirects + canonicals

**New canonical slugs (trailing slash):**

- `/evenimente/nunta-sibiu/`
- `/evenimente/botez-sibiu/`
- `/evenimente/evenimente-corporate-sibiu/`
- `/evenimente/club-edition-sibiu/`
- `/evenimente/evenimente-in-aer-liber-sibiu/`
- `/evenimente/petreceri-sibiu/`
- `/evenimente/revelion-sibiu/`
- `/evenimente/revelion-sibiu/2026/`

**301 redirects (Vercel):**

- `/evenimente/nunta` & `/evenimente/nunta/` → `/evenimente/nunta-sibiu/`
- `/evenimente/botez` & `/evenimente/botez/` → `/evenimente/botez-sibiu/`
- `/evenimente/corporate` & `/evenimente/corporate/` → `/evenimente/evenimente-corporate-sibiu/`
- `/evenimente/club-edition` & `/evenimente/club-edition/` → `/evenimente/club-edition-sibiu/`
- `/evenimente/aer-liber` & `/evenimente/aer-liber/` → `/evenimente/evenimente-in-aer-liber-sibiu/`
- `/evenimente/petreceri` & `/evenimente/petreceri/` → `/evenimente/petreceri-sibiu/`
- `/evenimente/revelion` & `/evenimente/revelion/` → `/evenimente/revelion-sibiu/`
- `/evenimente/revelion/2026` & `/evenimente/revelion/2026/` → `/evenimente/revelion-sibiu/2026/`

**Canonicals**: All relevant pages use canonical with trailing slash (via `seo.ts` and layout props).

**Internal links**: Navbar, Footer, EventTypesCarousel, EventsCarousel, evenimente/index – all point to the new `-sibiu` URLs with trailing slash where used.

**Files:**

- **Added**: `src/pages/evenimente/nunta-sibiu.astro`, `botez-sibiu.astro`, `evenimente-corporate-sibiu.astro`, `club-edition-sibiu.astro`, `evenimente-in-aer-liber-sibiu.astro`, `petreceri-sibiu.astro`, `revelion-sibiu.astro`, `revelion-sibiu/2026.astro`.
- **Removed**: `nunta.astro`, `botez.astro`, `corporate.astro`, `club-edition.astro`, `aer-liber.astro`, `petreceri.astro`, `revelion.astro`, `revelion/2026.astro`.
- **Modified**: `vercel.json` (redirects; removed sitemap rewrite), `src/utils/seo.ts` (trailing slash), `src/components/Navbar.astro`, `src/components/EventTypesCarousel.astro`, `src/components/EventsCarousel.astro`, `src/pages/evenimente/index.astro`.

---

## 5) Galerie JSON-LD

- **Removed**: Per-image `ImageObject` JSON-LD blocks.
- **Added**: One `CollectionPage` (name, description, url, `mainEntity` → `@id` of site Organization) and one `EventVenue` (Organization) from `generateLocalBusinessSchema()`.
- **File**: `src/pages/galerie.astro` (canonical set to `/galerie/`).

---

## 6) Duplicate H1 fixes

- **politica-cookies**, **gdpr**, **politica-confidentialitate**: Content card header changed from `<h1>` to `<h2>` so each page has a single H1 (the one in LegalLayout hero).
- **Files**: `src/pages/politica-cookies.astro`, `src/pages/gdpr.astro`, `src/pages/politica-confidentialitate.astro`.
- **Legal canonicals**: Canonical set to trailing-slash URLs (`/politica-cookies/`, `/gdpr/`, `/politica-confidentialitate/`).

---

## Files changed (list)

**Config / build**

- `astro.config.mjs` – sitemap removed, `trailingSlash: 'always'`
- `package.json` – build script runs sitemap generator
- `vercel.json` – sitemap rewrite removed; event redirects added
- `public/robots.txt` – assets allowed, Googlebot-Image fixed, single Sitemap
- `scripts/generate-sitemap.js` – new

**Utils / layouts**

- `src/utils/seo.ts` – canonical trailing slash
- `src/layouts/BaseLayout.astro` – one font preload
- `src/layouts/LegalLayout.astro` – one font preload; legal links with trailing slash

**Pages**

- `src/pages/galerie.astro` – JSON-LD + canonical
- `src/pages/politica-cookies.astro` – H2 + canonical
- `src/pages/gdpr.astro` – H2 + canonical
- `src/pages/politica-confidentialitate.astro` – H2 + canonical
- `src/pages/evenimente/index.astro` – event links + canonical

**Event pages (new)**

- `src/pages/evenimente/nunta-sibiu.astro`
- `src/pages/evenimente/botez-sibiu.astro`
- `src/pages/evenimente/evenimente-corporate-sibiu.astro`
- `src/pages/evenimente/club-edition-sibiu.astro`
- `src/pages/evenimente/evenimente-in-aer-liber-sibiu.astro`
- `src/pages/evenimente/petreceri-sibiu.astro`
- `src/pages/evenimente/revelion-sibiu.astro`
- `src/pages/evenimente/revelion-sibiu/2026.astro`

**Event pages (removed)**

- `src/pages/evenimente/nunta.astro`, `botez.astro`, `corporate.astro`, `club-edition.astro`, `aer-liber.astro`, `petreceri.astro`, `revelion.astro`, `revelion/2026.astro`

**Components**

- `src/components/Navbar.astro` – event links
- `src/components/EventTypesCarousel.astro` – event links
- `src/components/EventsCarousel.astro` – event links

---

## Sitemap URL list (canonical, trailing slash)

- `/`
- `/contact/`
- `/despre-noi/`
- `/evenimente/`
- `/evenimente/nunta-sibiu/`
- `/evenimente/botez-sibiu/`
- `/evenimente/evenimente-corporate-sibiu/`
- `/evenimente/club-edition-sibiu/`
- `/evenimente/evenimente-in-aer-liber-sibiu/`
- `/evenimente/petreceri-sibiu/`
- `/evenimente/revelion-sibiu/`
- `/evenimente/revelion-sibiu/2026/`
- `/evenimente/evenimente-proprii/`
- `/galerie/`
- `/gdpr/`
- `/informatie-legala/`
- `/pachete-meniuri/`
- `/politica-confidentialitate/`
- `/politica-cookies/`
- `/resurse/`
- `/setari-cookies/`
- `/termeni-conditii/`

---

## Quick checks

- **Build**: `pnpm build` or `npm run build` – should complete and produce `dist/sitemap.xml` (and no `sitemap-index.xml` / `sitemap-0.xml` in deployment).
- **Lighthouse**: Performance, SEO, best practices.
- **Rich Results Test**: [Google Rich Results Test](https://search.google.com/test/rich-results) for `/galerie/` and a few event pages.
- **Redirects**: Open old URLs (e.g. `/evenimente/nunta/`) and confirm 301 to `/evenimente/nunta-sibiu/`.
