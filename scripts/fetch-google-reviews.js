/**
 * Script pentru colectarea automată a recenziilor Google
 * 
 * Acest script colectează recenziile de 5 stele de pe Google Business Profile
 * folosind Google Places API sau Google My Business API.
 * 
 * Pentru a folosi acest script:
 * 1. Obține un API key de la Google Cloud Console
 * 2. Activează Places API sau My Business API
 * 3. Configurează variabilele de mediu necesare
 * 4. Rulează scriptul periodic (cron job sau serverless function)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from 'dotenv';

// Load environment variables from .env file
config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Configurare
const CONFIG = {
  // Place ID de la Google Business Profile
  // Place ID pentru Odissea Events Hall
  PLACE_ID: process.env.GOOGLE_PLACE_ID || 'ChIJsSCeN_dnTEcRjuNOLDHmX4g',
  // API Key de la Google Cloud Console (folosește PUBLIC_GOOGLE_MAPS_API_KEY din .env)
  API_KEY: process.env.PUBLIC_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_PLACES_API_KEY || 'YOUR_API_KEY_HERE',
  // Calea către fișierul de output
  OUTPUT_PATH: path.join(__dirname, '../src/data/google-reviews.json'),
  // Doar recenzii cu 5 stele
  MIN_RATING: 5,
  // Număr maxim de recenzii (sortate după timp, cele mai recente)
  MAX_REVIEWS: 50
};

/**
 * Colectează recenzii de pe Google Places API
 */
async function fetchGoogleReviews() {
  try {
    // Verifică dacă API key-ul este configurat
    if (!CONFIG.API_KEY || CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
      throw new Error('API Key nu este configurat! Configurează PUBLIC_GOOGLE_MAPS_API_KEY în .env');
    }
    
    console.log(`🔑 Folosind API Key: ${CONFIG.API_KEY.substring(0, 10)}...`);
    console.log(`📍 Place ID: ${CONFIG.PLACE_ID}`);
    
    // Places API (New) - folosește POST request cu field mask
    // IMPORTANT: API key-ul trebuie să aibă Places API (New) activat
    // Pentru server-side requests, API key-ul nu trebuie să aibă restricții de referrer
    const url = `https://places.googleapis.com/v1/places/${CONFIG.PLACE_ID}`;
    
    console.log(`🌐 Requesting: ${url}`);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': CONFIG.API_KEY,
        'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,reviews'
      },
      body: JSON.stringify({})
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ Error response:`, errorText);
      throw new Error(`HTTP Error: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    
    // Places API (New) nu returnează status în același format
    if (data.error) {
      throw new Error(`Google Places API Error: ${data.error.code} - ${data.error.message || 'Unknown error'}`);
    }
    
    const place = data;
    const reviews = place.reviews || [];
    
    console.log(`📊 Total recenzii primite de la API: ${reviews.length}`);
    
    // Filtrează doar recenzii cu 5 stele
    const fiveStarReviews = reviews.filter(review => review.rating === CONFIG.MIN_RATING);
    console.log(`⭐ Recenzii cu 5 stele: ${fiveStarReviews.length}`);
    
    // Sortează recenziile după timp (cele mai recente primul)
    // time este timestamp în secunde, deci mai mare = mai recent
    const sortedReviews = fiveStarReviews
      .sort((a, b) => {
        const timeA = a.time || 0;
        const timeB = b.time || 0;
        return timeB - timeA; // Sortare descendentă - cele mai recente primul
      })
      .slice(0, CONFIG.MAX_REVIEWS)
      .map((review, index) => {
        const hasPhoto = review.profile_photo_url && review.profile_photo_url.startsWith('http');
        if (hasPhoto) {
          console.log(`📸 Recenzie ${index + 1}: ${review.author_name} - ARE POZĂ: ${review.profile_photo_url.substring(0, 50)}...`);
        }
        return {
          author_name: review.author_name,
          author_url: review.author_url,
          // Asigură-te că profile_photo_url este inclus (poate fi null sau URL)
          profile_photo_url: review.profile_photo_url || null,
          rating: review.rating,
          relative_time_description: review.relative_time_description,
          text: review.text,
          time: review.time
        };
      });
    
    const reviewsWithPhotos = sortedReviews.filter(r => r.profile_photo_url).length;
    console.log(`📷 Recenzii cu poze: ${reviewsWithPhotos} din ${sortedReviews.length}`);
    
    // Salvează recenziile în fișier JSON
    const outputData = {
      place_name: place.name,
      overall_rating: place.rating,
      total_ratings: place.user_ratings_total,
      five_star_reviews: sortedReviews,
      last_updated: new Date().toISOString()
    };
    
    // Creează directorul dacă nu există
    const outputDir = path.dirname(CONFIG.OUTPUT_PATH);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    fs.writeFileSync(CONFIG.OUTPUT_PATH, JSON.stringify(outputData, null, 2), 'utf-8');
    
    console.log(`✅ Colectate ${sortedReviews.length} recenzii cu 5 stele (${reviewsWithPhotos} cu poze)`);
    console.log(`📁 Salvate în: ${CONFIG.OUTPUT_PATH}`);
    console.log(`📅 Ultima actualizare: ${outputData.last_updated}`);
    
    return outputData;
  } catch (error) {
    console.error('❌ Eroare la colectarea recenziilor:', error.message);
    throw error;
  }
}

/**
 * Colectează recenzii folosind Google My Business API (alternativă)
 * 
 * Notă: Această metodă necesită autentificare OAuth 2.0 și este mai complexă
 */
async function fetchGoogleMyBusinessReviews() {
  // Implementare pentru Google My Business API
  // Necesită: OAuth 2.0, access token, location ID
  console.log('Google My Business API - implementare necesară');
}

// Rulează scriptul dacă este apelat direct
if (import.meta.url === `file://${process.argv[1]}`) {
  fetchGoogleReviews()
    .then(() => {
      console.log('✅ Script finalizat cu succes');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Script eșuat:', error);
      process.exit(1);
    });
}

export { fetchGoogleReviews, fetchGoogleMyBusinessReviews };
