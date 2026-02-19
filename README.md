# Odissea Events Hall Website

Site web pentru Odissea Events Hall - sală de evenimente premium din Sibiu.

## Tehnologii

- **Astro** - Framework static site generator
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **Vercel** - Deployment

## Structură Proiect

```
odissea/
├── src/
│   ├── components/     # Componente reutilizabile
│   ├── layouts/        # Layout-uri
│   ├── pages/          # Pagini
│   ├── styles/         # Stiluri globale
│   └── utils/          # Utilitare
├── public/             # Assets statice
├── docs/               # Documentație
└── scripts/            # Scripturi utilitare
```

## Comenzi

```bash
# Development
npm run dev

# Build
npm run build

# Preview
npm run preview

# Lint
npm run lint

# Format
npm run format
```

## Status Implementare

### ✅ Completat
- Setup proiect Astro cu Tailwind CSS
- Structură foldere și organizare assets
- Configurare fonturi locale
- Tailwind config cu culori brand
- BaseLayout cu meta tags și schema markup
- Navbar responsive cu dropdown
- Footer complet cu linkuri legale
- Back to Top button
- Homepage cu hero section
- Pagini evenimente (nuntă, botez, revelion)
- Pagini secundare (contact, despre noi, galerie, pachete-meniuri)
- Pagini legale (6 pagini)
- Pagină 404
- Cookie consent banner
- robots.txt, ai.txt, humans.txt

### 🚧 În Progres / De Făcut
- Pagini evenimente rămase (petreceri, corporate detaliat, club-edition, evenimente proprii, aer liber)
- Componente reutilizabile suplimentare (TestimonialCarousel, TrustBadges, EventConfigurator)
- Componente animații (FadeIn, SlideIn, ScrollReveal)
- Schema markup complet pentru toate paginile
- Sitemap.xml generat automat
- Scripturi conversie imagini
- Procesare PDF-uri
- Integrare EmailJS
- Optimizări performanță finale
- Testing complet

## Note

- Fonturile locale trebuie descărcate și adăugate în `/public/fonts/`
- Imagini pentru galerie trebuie adăugate în `/public/images/gallery/`
- Configurare EmailJS necesară pentru formulare
- Video YouTube ID necesar pentru hero homepage

## Deployment

Site-ul este configurat pentru deployment pe Vercel. Configurarea se face automat din `vercel.json`.

