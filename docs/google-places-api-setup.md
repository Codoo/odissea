# Configurare Google Places API pentru Recenzii

## Configurare API Key Client-Side

Pentru a folosi Google Places API direct din browser (client-side) pentru recenzii, urmează acești pași:

### 1. Obține API Key-ul

1. Accesează [Google Cloud Console](https://console.cloud.google.com/)
2. Creează un proiect nou sau selectează unul existent
3. Activează **Places API (New)** - IMPORTANT: Trebuie să activezi Places API (New), nu Places API legacy
4. Mergi la "APIs & Services" → "Credentials" → "Create Credentials" → "API Key"
5. Copiază API Key-ul

### 2. Configurează Restricțiile API Key-ului

**IMPORTANT**: Pentru client-side usage cu Places API (New), API key-ul trebuie să aibă restricții de referrer HTTP:

1. Click pe API key-ul creat
2. La "Application restrictions", selectează **"HTTP referrers (web sites)"**
3. Adaugă următoarele referrers:
   - `https://odissea-events.ro/*`
   - `https://www.odissea-events.ro/*`
   - `https://*.vercel.app/*` (pentru staging)
   - `http://localhost:*` (pentru development)
   - `http://localhost:4321/*` (pentru development local)
4. La "API restrictions", selectează **"Restrict key"** și alege doar **"Places API (New)"**
5. Salvează modificările

### 3. Configurează Variabila de Mediu

Adaugă în fișierul `.env` (în root-ul proiectului):

```bash
PUBLIC_GOOGLE_MAPS_API_KEY=your-api-key-here
```

**Notă**: Prefixul `PUBLIC_` este necesar pentru ca variabila să fie disponibilă în browser (client-side).

### 4. Verificare

După configurare:

1. Rulează `npm run dev`
2. Deschide pagina în browser
3. Deschide DevTools → Console
4. Ar trebui să vezi mesaje despre fetch-ul recenziilor
5. Dacă API key-ul este configurat corect, recenziile vor fi actualizate automat din API

## Cum Funcționează

- **Client-Side Fetch**: Recenziile sunt fetch-ate direct din browser folosind Places API (legacy) cu GET requests
- **Fallback**: Dacă API key-ul nu este configurat sau request-ul eșuează, se folosesc recenziile statice din `src/data/google-reviews.json`
- **Securitate**: API key-ul este restricționat la domeniul tău, deci este sigur să fie expus în browser
- **Rate Limits**: Places API are limite de rate (gratuit: 1000 requests/zi). Fetch-ul se face o dată la încărcarea paginii.

## Actualizare Automată

Pentru actualizare automată a recenziilor statice (fallback), poți rula scriptul:

```bash
node scripts/fetch-google-reviews-new.js
```

Acest script folosește Places API (New) server-side și actualizează `src/data/google-reviews.json`.

## Troubleshooting

### API key nu funcționează în browser
- Verifică că API key-ul are restricții de HTTP referrer configurate corect
- Verifică că Places API este activat în Google Cloud Console
- Verifică că variabila `PUBLIC_GOOGLE_MAPS_API_KEY` este setată în `.env`

### Erori CORS
- Places API (New) suportă CORS pentru POST requests din browser cu headers speciale (`X-Goog-Api-Key`, `X-Goog-FieldMask`)
- Dacă vezi erori CORS, verifică că:
  - Folosești Places API (New), nu Places API (legacy)
  - API key-ul are restricții de HTTP referrer configurate corect
  - Headers-urile `X-Goog-Api-Key` și `X-Goog-FieldMask` sunt setate corect

### Recenziile nu se actualizează
- Verifică Console-ul browser-ului pentru erori
- Verifică că API key-ul este valid și nu a depășit limitele de rate
- Fallback-ul la recenziile statice va funcționa întotdeauna

