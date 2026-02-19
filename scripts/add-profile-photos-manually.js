/**
 * Script pentru adăugarea manuală a pozelor de profil din Google
 * 
 * Instrucțiuni detaliate:
 * 1. Deschide în browser: https://www.google.com/maps/place/Odissea+Events+Hall
 * 2. Scroll până la secțiunea de recenzii
 * 3. Pentru fiecare recenzie cu poză de profil:
 *    - Click dreapta pe poza de profil (avatar-ul circular)
 *    - Selectează "Copy image address" sau "Copy image URL"
 *    - Copiază URL-ul (va arăta ca: https://lh3.googleusercontent.com/a-/AOh14Gi...)
 * 4. Adaugă URL-ul în array-ul profilePhotosMap de mai jos, corespunzător numelui reviewerului
 * 5. Rulează: node scripts/add-profile-photos-manually.js
 * 
 * NOTĂ: Poți adăuga pozele în mai multe runde - scriptul actualizează doar pozele noi
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REVIEWS_PATH = path.join(__dirname, '../src/data/google-reviews.json');

// Mapează numele reviewerilor cu URL-urile pozelor de profil din Google
// Format: "Nume Complet": "https://..."
// IMPORTANT: Numele trebuie să fie exact ca în recenzii (case-sensitive)
const profilePhotosMap = {
  // Adaugă aici URL-urile pozelor copiate din Google Maps
  // Exemplu:
  // "Maria Popescu": "https://lh3.googleusercontent.com/a-/AOh14Gi...",
  // "Ion Georgescu": "https://lh3.googleusercontent.com/a-/AOh14Gi...",
  
  // Lista recenziilor fără poze (pentru referință):
  // Poți copia numele din src/data/google-reviews.json și adăuga URL-urile aici
};

function updateProfilePhotos() {
  try {
    const reviewsData = JSON.parse(fs.readFileSync(REVIEWS_PATH, 'utf-8'));
    
    // Afișează recenziile fără poze pentru referință
    const reviewsWithoutPhotos = reviewsData.five_star_reviews.filter(r => !r.profile_photo_url);
    console.log(`\n📋 Recenzii fără poze de profil: ${reviewsWithoutPhotos.length} din ${reviewsData.five_star_reviews.length}`);
    
    if (reviewsWithoutPhotos.length > 0 && Object.keys(profilePhotosMap).length === 0) {
      console.log('\n📝 Primele 10 recenzii fără poze (pentru referință):');
      reviewsWithoutPhotos.slice(0, 10).forEach((review, index) => {
        console.log(`   ${index + 1}. "${review.author_name}"`);
      });
      console.log('\n💡 Copiază numele din lista de mai sus și adaugă URL-urile pozelor în profilePhotosMap');
    }
    
    let updated = 0;
    let skipped = 0;
    reviewsData.five_star_reviews.forEach((review) => {
      if (profilePhotosMap[review.author_name]) {
        // Verifică dacă poza există deja
        if (review.profile_photo_url && review.profile_photo_url === profilePhotosMap[review.author_name]) {
          skipped++;
          return;
        }
        review.profile_photo_url = profilePhotosMap[review.author_name];
        updated++;
        console.log(`✅ Actualizat: ${review.author_name}`);
      }
    });
    
    if (skipped > 0) {
      console.log(`\n⏭️  Sărit ${skipped} poze (deja existente)`);
    }
    
    fs.writeFileSync(REVIEWS_PATH, JSON.stringify(reviewsData, null, 2), 'utf-8');
    
    console.log(`\n✅ Actualizate ${updated} poze de profil`);
    console.log(`📁 Fișier: ${REVIEWS_PATH}`);
    
    const finalCount = reviewsData.five_star_reviews.filter(r => r.profile_photo_url).length;
    console.log(`📊 Total recenzii cu poze: ${finalCount} din ${reviewsData.five_star_reviews.length}`);
    
    if (updated === 0 && Object.keys(profilePhotosMap).length > 0) {
      console.log(`\n⚠️  Nu s-au actualizat poze. Verifică dacă numele din profilePhotosMap corespund exact cu numele din recenzii.`);
    }
    
    console.log(`\n💡 Pentru a adăuga mai multe poze:`);
    console.log(`   1. Deschide: https://www.google.com/maps/place/Odissea+Events+Hall`);
    console.log(`   2. Scroll la recenzii`);
    console.log(`   3. Click dreapta pe poza de profil -> "Copy image address"`);
    console.log(`   4. Adaugă în profilePhotosMap din acest script`);
    console.log(`   5. Rulează din nou: node scripts/add-profile-photos-manually.js`);
    
    return reviewsData;
  } catch (error) {
    console.error('❌ Eroare:', error.message);
    throw error;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    updateProfilePhotos();
    console.log('\n✅ Script finalizat!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Script eșuat:', error);
    process.exit(1);
  }
}

export { updateProfilePhotos };

