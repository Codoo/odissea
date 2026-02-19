/**
 * Script pentru colectarea automată a recenziilor Google
 * Folosește Places API (New) cu API key fără restricții de referrer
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
  // API Key de la Google Cloud Console
  API_KEY: process.env.PUBLIC_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_PLACES_API_KEY || '',
  // Calea către fișierul de output
  OUTPUT_PATH: path.join(__dirname, '../src/data/google-reviews.json'),
  // Doar recenzii cu 5 stele
  MIN_RATING: 5,
  // Număr maxim de recenzii (sortate după timp, cele mai recente)
  MAX_REVIEWS: 50
};

/**
 * Colectează recenzii de pe Google Places API (New)
 */
async function fetchGoogleReviews() {
  try {
    if (!CONFIG.API_KEY || CONFIG.API_KEY === 'YOUR_API_KEY_HERE') {
      throw new Error('API Key nu este configurat!');
    }
    
    console.log(`🔑 Folosind API Key: ${CONFIG.API_KEY.substring(0, 15)}...`);
    console.log(`📍 Place ID: ${CONFIG.PLACE_ID}`);
    
    // Places API (New) - folosește GET request pentru place details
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
      if (errorText.includes('API_KEY_HTTP_REFERRER_BLOCKED')) {
        console.error('\n⚠️  ATENȚIE: API key-ul are restricții de referrer HTTP.');
        console.error('📝 Pentru server-side requests, trebuie să elimini restricțiile de referrer din Google Cloud Console:');
        console.error('   1. Mergi la Google Cloud Console → APIs & Services → Credentials');
        console.error('   2. Click pe API key-ul tău');
        console.error('   3. La "Application restrictions", selectează "None" sau "IP addresses"');
        console.error('   4. Salvează modificările');
        console.error('\n💡 Alternativă: Poți folosi un API key separat pentru server-side requests fără restricții de referrer.');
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
    
    // Sortează recenziile după timp (cele mai recente primul)
    const sortedReviews = fiveStarReviews
      .sort((a, b) => {
        const timeA = a.publishTime?.seconds || a.time || 0;
        const timeB = b.publishTime?.seconds || b.time || 0;
        return timeB - timeA; // Sortare descendentă - cele mai recente primul
      })
      .slice(0, CONFIG.MAX_REVIEWS)
      .map((review, index) => {
        // Places API (New) folosește publishTime în loc de time
        const publishTime = review.publishTime?.seconds || review.time || 0;
        const relativeTime = review.relativePublishTimeDescription || review.relative_time_description || 'recent';
        
        // Extrage profile photo URL
        const profilePhotoUrl = review.authorAttribution?.photoUri || review.profile_photo_url || null;
        
        const hasPhoto = profilePhotoUrl && profilePhotoUrl.startsWith('http');
        if (hasPhoto) {
          console.log(`📸 Recenzie ${index + 1}: ${review.authorAttribution?.displayName || review.author_name} - ARE POZĂ`);
        }
        
        return {
          author_name: review.authorAttribution?.displayName || review.author_name,
          author_url: review.authorAttribution?.uri || review.author_url || null,
          profile_photo_url: profilePhotoUrl,
          rating: review.rating || review.starRating || CONFIG.MIN_RATING,
          relative_time_description: relativeTime,
          text: review.text?.text || review.text,
          time: publishTime
        };
      });
    
    const reviewsWithPhotos = sortedReviews.filter(r => r.profile_photo_url).length;
    console.log(`📷 Recenzii cu poze: ${reviewsWithPhotos} din ${sortedReviews.length}`);
    
    // Salvează recenziile în fișier JSON
    const outputData = {
      place_name: place.displayName?.text || place.name || 'Odissea Events Hall',
      overall_rating: place.rating || 4.7,
      total_ratings: place.userRatingCount || place.user_ratings_total || 319,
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

export { fetchGoogleReviews };

