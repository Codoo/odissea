/**
 * Script pentru preluarea automată a pozelor de profil din Google Reviews
 * Folosește Google Places API pentru a prelua pozele reale
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REVIEWS_PATH = path.join(__dirname, '../src/data/google-reviews.json');
const PLACE_ID = 'ChIJsSCeN_dnTEcRjuNOLDHmX4g';

/**
 * Preia pozele de profil folosind Google Places API
 * NOTĂ: Necesită API key în variabila de mediu GOOGLE_PLACES_API_KEY
 */
async function fetchRealProfilePhotos() {
  try {
    const API_KEY = process.env.GOOGLE_PLACES_API_KEY;
    
    if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
      console.log('⚠️  API key nu este configurat!');
      console.log('📝 Pentru a prelua pozele automat:');
      console.log('   1. Obține un API key de la Google Cloud Console');
      console.log('   2. Activează Places API');
      console.log('   3. Setează: export GOOGLE_PLACES_API_KEY="your-key"');
      console.log('   4. Rulează din nou scriptul');
      console.log('\n💡 Alternativă: Folosește scripts/add-profile-photos-manually.js pentru adăugare manuală');
      return;
    }

    const reviewsData = JSON.parse(fs.readFileSync(REVIEWS_PATH, 'utf-8'));
    
    console.log('🔍 Preluând poze de profil din Google Places API...');
    
    const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=reviews&key=${API_KEY}&language=ro`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.status !== 'OK') {
      throw new Error(`Google Places API Error: ${data.status} - ${data.error_message || 'Unknown error'}`);
    }
    
    const place = data.result;
    const reviews = place.reviews || [];
    
    // Creează un map de nume -> profile_photo_url
    const photoMap = {};
    reviews.forEach(review => {
      if (review.profile_photo_url && review.profile_photo_url.startsWith('http')) {
        photoMap[review.author_name] = review.profile_photo_url;
      }
    });
    
    // Actualizează recenziile cu pozele reale
    let updated = 0;
    reviewsData.five_star_reviews.forEach((review) => {
      if (photoMap[review.author_name]) {
        review.profile_photo_url = photoMap[review.author_name];
        updated++;
        console.log(`✅ ${review.author_name}: ${photoMap[review.author_name].substring(0, 50)}...`);
      }
    });
    
    fs.writeFileSync(REVIEWS_PATH, JSON.stringify(reviewsData, null, 2), 'utf-8');
    
    console.log(`\n✅ Actualizate ${updated} poze de profil din ${reviews.length} recenzii Google`);
    console.log(`📁 Fișier: ${REVIEWS_PATH}`);
    
    return reviewsData;
  } catch (error) {
    console.error('❌ Eroare:', error.message);
    console.log('\n💡 Alternativă: Folosește scripts/add-profile-photos-manually.js pentru adăugare manuală');
    throw error;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fetchRealProfilePhotos()
    .then(() => {
      console.log('\n✅ Script finalizat!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Script eșuat:', error);
      process.exit(1);
    });
}

export { fetchRealProfilePhotos };

