# Script pentru Preluarea Recenziilor Google

Acest script preia automat recenziile de 5 stele de pe Google Business Profile pentru Odissea Events Hall.

## Pași pentru Configurare

### 1. Obține Place ID-ul

Place ID-ul poate fi obținut în mai multe moduri:

**Opțiunea 1: Din URL-ul Google Maps**
- Deschide [Google Maps](https://www.google.com/maps) și caută "Odissea Events Hall, Cristian, Sibiu"
- Click dreapta pe locație → "Ce este aici?"
- Place ID-ul va apărea în URL sau poți folosi [Place ID Finder](https://developers.google.com/maps/documentation/places/web-service/place-id)

**Opțiunea 2: Folosind Google Place ID Finder**
- Accesează: https://developers.google.com/maps/documentation/places/web-service/place-id
- Caută "Odissea Events Hall, Strada L, Cristian, Sibiu 557085"
- Copiază Place ID-ul (format: `ChIJ...`)

### 2. Obține API Key-ul

1. Accesează [Google Cloud Console](https://console.cloud.google.com/)
2. Creează un proiect nou sau selectează unul existent
3. Activează **Places API** (nu Places API (New))
4. Mergi la "Credentials" → "Create Credentials" → "API Key"
5. Copiază API Key-ul

### 3. Configurează Scriptul

Editează `scripts/fetch-google-reviews.js` și actualizează:

```javascript
PLACE_ID: 'ChIJ...', // Place ID-ul real
API_KEY: 'YOUR_API_KEY_HERE', // API Key-ul tău
```

Sau setează variabilele de mediu:

```bash
export GOOGLE_PLACE_ID="ChIJ..."
export GOOGLE_PLACES_API_KEY="your-api-key-here"
```

### 4. Rulează Scriptul

```bash
cd scripts
node fetch-google-reviews.js
```

Scriptul va:
- Preia ultimele 20 de recenzii cu 5 stele
- Sortează recenziile după timp (cele mai recente primul)
- Include pozele de profil când sunt disponibile
- Salvează datele în `src/data/google-reviews.json`

### 5. Verifică Rezultatele

După rulare, verifică `src/data/google-reviews.json` pentru a vedea dacă recenziile au fost preluate corect și dacă includ pozele de profil.

## Notă Importantă

- Google Places API are limite de rate (gratuit: 1000 requests/zi)
- Recenziile sunt sortate după timp (cele mai recente primul)
- Doar recenziile cu 5 stele sunt preluate
- Pozele de profil sunt incluse automat când sunt disponibile în API

## Actualizare Automată

Pentru actualizare automată, poți configura un cron job sau un serverless function (Vercel, Netlify Functions) care rulează scriptul periodic.

