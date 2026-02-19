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

## Note

- Fonturile locale trebuie descărcate și adăugate în `/public/fonts/`
- Imagini pentru galerie trebuie adăugate în `/public/images/gallery/`
- Configurare EmailJS necesară pentru formulare
- Video YouTube ID necesar pentru hero homepage

## Deployment

Site-ul este configurat pentru deployment pe Vercel. Configurarea se face automat din `vercel.json`.

