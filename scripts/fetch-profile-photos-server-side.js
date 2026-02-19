/**
 * Script pentru extragerea pozelor de profil din Google Reviews
 * Rulează server-side, deci nu necesită restricții de referrer HTTP pentru localhost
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
  // Place ID pentru Odissea Events Hall
  PLACE_ID: process.env.GOOGLE_PLACE_ID || 'ChIJsSCeN_dnTEcRjuNOLDHmX4g',
  // API Key de la Google Cloud Console
  // IMPORTANT: Pentru server-side requests, API key-ul poate avea restricții de IP sau "None"
  API_KEY: process.env.PUBLIC_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_PLACES_API_KEY || '',
  // Calea către fișierul de output
  OUTPUT_PATH: path.join(__dirname, '../src/data/google-reviews.json'),
  // Doar recenzii cu 5 stele
  MIN_RATING: 5,
  // Număr maxim de recenzii
  MAX_REVIEWS: 50
};

/**
 * Colectează recenzii și poze de profil folosind Google Places API (New)
 * Rulează server-side, deci nu necesită restricții de referrer HTTP
 */
async function fetchProfilePhotos() {
  try {
    if (!CONFIG.API_KEY || CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
      throw new Error('API Key nu este configurat! Setează PUBLIC_GOOGLE_MAPS_API_KEY în .env');
    }
    
    console.log(`🔑 Folosind API Key: ${CONFIG.API_KEY.substring(0, 15)}...`);
    console.log(`📍 Place ID: ${CONFIG.PLACE_ID}`);
    
    // Citește recenziile existente
    let existingReviews = [];
    if (fs.existsSync(CONFIG.OUTPUT_PATH)) {
      const existingData = JSON.parse(fs.readFileSync(CONFIG.OUTPUT_PATH, 'utf-8'));
      existingReviews = existingData.five_star_reviews || [];
      console.log(`📖 Citite ${existingReviews.length} recenzii existente`);
    }
    
    // Places API (New) - folosește GET request pentru server-side
    const url = `https://places.googleapis.com/v1/places/${CONFIG.PLACE_ID}`;
    
    console.log(`🌐 Requesting: ${url}`);
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': CONFIG.API_KEY,
        'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,reviews.authorAttribution,reviews.rating,reviews.text,reviews.publishTime,reviews.relativePublishTimeDescription'
      }
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error(`❌ Error response:`, errorText);
      
      // Dacă avem eroare de referrer, sugerează soluția
      if (errorText.includes('API_KEY_HTTP_REFERRER_BLOCKED') || errorText.includes('referer')) {
        console.error('\n⚠️  ATENȚIE: API key-ul are restricții de referrer HTTP.');
        console.error('📝 Pentru server-side requests, trebuie să elimini restricțiile de referrer din Google Cloud Console:');
        console.error('   1. Mergi la Google Cloud Console → APIs & Services → Credentials');
        console.error('   2. Click pe API key-ul tău');
        console.error('   3. La "Application restrictions", selectează "None"');
        console.error('   4. Salvează modificările');
        console.error('\n💡 Alternativă: Creează un API key separat pentru server-side requests fără restricții de referrer.');
      }
      
      throw new Error(`HTTP Error: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    
    if (data.error) {
      throw new Error(`Google Places API Error: ${data.error.code} - ${data.error.message || 'Unknown error'}`);
    }
    
    const place = data;
    const reviews = place.reviews || [];
    
    console.log(`📊 Total recenzii primite de la API: ${reviews.length}`);
    
    // Filtrează doar recenzii cu 5 stele
    const fiveStarReviews = reviews.filter(review => review.rating === CONFIG.MIN_RATING);
    console.log(`⭐ Recenzii cu 5 stele: ${fiveStarReviews.length}`);
    
    // Creează un map de nume -> profile_photo_url din API
    const photoMap = {};
    fiveStarReviews.forEach(review => {
      const authorName = review.authorAttribution?.displayName;
      const photoUrl = review.authorAttribution?.photoUri;
      if (authorName && photoUrl) {
        photoMap[authorName] = photoUrl;
        console.log(`📸 ${authorName}: ${photoUrl.substring(0, 60)}...`);
      }
    });
    
    const reviewsWithPhotos = Object.keys(photoMap).length;
    console.log(`📷 Recenzii cu poze de profil: ${reviewsWithPhotos} din ${fiveStarReviews.length}`);
    
    // Actualizează recenziile existente cu pozele de profil
    let updated = 0;
    existingReviews.forEach((review) => {
      if (photoMap[review.author_name] && !review.profile_photo_url) {
        review.profile_photo_url = photoMap[review.author_name];
        updated++;
      }
    });
    
    // Sortează recenziile după timp (cele mai recente primul)
    const sortedReviews = existingReviews
      .sort((a, b) => {
        const timeA = a.time || 0;
        const timeB = b.time || 0;
        return timeB - timeA; // Sortare descendentă - cele mai recente primul
      })
      .slice(0, CONFIG.MAX_REVIEWS);
    
    // Salvează recenziile actualizate în fișier JSON
    const outputData = {
      place_name: place.displayName?.text || 'Odissea Events Hall',
      overall_rating: place.rating || 4.7,
      total_ratings: place.userRatingCount || place.user_ratings_total || 320,
      five_star_reviews: sortedReviews,
      last_updated: new Date().toISOString()
    };
    
    // Creează directorul dacă nu există
    const outputDir = path.dirname(CONFIG.OUTPUT_PATH);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }
    
    fs.writeFileSync(CONFIG.OUTPUT_PATH, JSON.stringify(outputData, null, 2), 'utf-8');
    
    console.log(`\n✅ Actualizate ${updated} poze de profil`);
    console.log(`📁 Salvate în: ${CONFIG.OUTPUT_PATH}`);
    console.log(`📅 Ultima actualizare: ${outputData.last_updated}`);
    console.log(`\n💡 Total recenzii în fișier: ${sortedReviews.length}`);
    console.log(`💡 Recenzii cu poze: ${sortedReviews.filter(r => r.profile_photo_url).length}`);
    
    return outputData;
  } catch (error) {
    console.error('❌ Eroare la extragerea pozelor:', error.message);
    throw error;
  }
}

// Rulează scriptul dacă este apelat direct
if (import.meta.url === `file://${process.argv[1]}`) {
  fetchProfilePhotos()
    .then(() => {
      console.log('\n✅ Script finalizat cu succes');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Script eșuat:', error);
      process.exit(1);
    });
}

export { fetchProfilePhotos };

