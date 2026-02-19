/**
 * Script pentru preluarea automată a pozelor de profil din Google Maps
 * Folosește scraping direct din Google Maps fără API key
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REVIEWS_PATH = path.join(__dirname, '../src/data/google-reviews.json');
const GOOGLE_MAPS_URL = 'https://www.google.com/maps/place/Odissea+Events+Hall/@45.791234,24.0718109,16z';

/**
 * Preia pozele de profil din Google Maps folosind scraping
 */
async function scrapeGooglePhotos() {
  try {
    const reviewsData = JSON.parse(fs.readFileSync(REVIEWS_PATH, 'utf-8'));
    
    console.log('🔍 Preluând poze de profil din Google Maps...');
    console.log('📝 Folosind scraping direct...');
    
    // Folosim un headless browser sau fetch cu user-agent
    const response = await fetch(GOOGLE_MAPS_URL, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });
    
    const html = await response.text();
    
    // Căutăm pattern-urile pentru pozele de profil din HTML
    // Google Maps folosește URL-uri de tip: https://lh3.googleusercontent.com/a-/AOh14Gi...
    const photoPattern = /https:\/\/lh3\.googleusercontent\.com\/a-[^"'\s]+/g;
    const photoUrls = html.match(photoPattern) || [];
    
    console.log(`📸 Găsite ${photoUrls.length} URL-uri de poze în HTML`);
    
    // Mapăm pozele la recenzii (aproximativ, bazat pe ordine)
    let updated = 0;
    reviewsData.five_star_reviews.forEach((review, index) => {
      if (photoUrls[index] && !review.profile_photo_url) {
        review.profile_photo_url = photoUrls[index];
        updated++;
        console.log(`✅ ${review.author_name}: ${photoUrls[index].substring(0, 50)}...`);
      }
    });
    
    fs.writeFileSync(REVIEWS_PATH, JSON.stringify(reviewsData, null, 2), 'utf-8');
    
    console.log(`\n✅ Actualizate ${updated} poze de profil`);
    console.log(`📁 Fișier: ${REVIEWS_PATH}`);
    
    if (updated === 0) {
      console.log('\n⚠️  Nu s-au găsit poze în HTML. Google Maps poate necesita autentificare sau protecție anti-scraping.');
      console.log('💡 Alternativă: Folosește browser-ul pentru a copia manual URL-urile pozelor');
    }
    
    return reviewsData;
  } catch (error) {
    console.error('❌ Eroare:', error.message);
    console.log('\n💡 Google Maps are protecție anti-scraping. Soluții alternative:');
    console.log('   1. Folosește Google Places API cu API key gratuit');
    console.log('   2. Copiază manual URL-urile pozelor din Google Maps');
    console.log('   3. Folosește un serviciu de scraping specializat');
    throw error;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  scrapeGooglePhotos()
    .then(() => {
      console.log('\n✅ Script finalizat!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Script eșuat:', error);
      process.exit(1);
    });
}

export { scrapeGooglePhotos };

