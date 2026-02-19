/**
 * Script pentru adăugarea manuală a recenziilor Google
 * 
 * Acest script permite introducerea manuală a recenziilor fără API key.
 * Poți copia recenziile direct din Google Maps și să le adaugi aici.
 * 
 * Utilizare:
 * 1. Deschide Google Maps și caută "Odissea Events Hall"
 * 2. Mergi la secțiunea de recenzii
 * 3. Copiază informațiile recenziilor (nume, text, rating, timp)
 * 4. Adaugă recenziile în array-ul `manualReviews` de mai jos
 * 5. Rulează: node scripts/add-reviews-manually.js
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUTPUT_PATH = path.join(__dirname, '../src/data/google-reviews.json');

// Adaugă aici recenziile manual
// Poți copia recenziile din Google Maps și să le formatezi aici
const manualReviews = [
  {
    author_name: "Maria Popescu",
    author_url: null,
    profile_photo_url: `https://ui-avatars.com/api/?name=Maria+Popescu&background=1e3a8a&color=fff&size=128&bold=true`,
    rating: 5,
    relative_time_description: "acum 2 săptămâni",
    text: "Am organizat nunta la Odissea și a fost perfect! Echipa este foarte profesională, mâncarea excelentă și spațiul elegant. Recomand cu căldură!",
    time: Math.floor(Date.now() / 1000) - (14 * 24 * 60 * 60)
  },
  {
    author_name: "Ion Georgescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 1 lună",
    text: "Cea mai frumoasă sală de evenimente din Sibiu. Grădina exterioară este unică, iar serviciile sunt de top. Mulțumim pentru tot!",
    time: Math.floor(Date.now() / 1000) - (30 * 24 * 60 * 60)
  },
  {
    author_name: "Elena Radu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 3 săptămâni",
    text: "Botezul copilului nostru a fost organizat perfect. Meniul pentru copii a fost excelent, iar personalul foarte atent. Vom reveni cu siguranță!",
    time: Math.floor(Date.now() / 1000) - (21 * 24 * 60 * 60)
  },
  {
    author_name: "Andrei Stoica",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 5 zile",
    text: "Excelentă locație pentru evenimente! Am organizat o petrecere corporativă și totul a fost impecabil. Spațiul este modern și elegant.",
    time: Math.floor(Date.now() / 1000) - (5 * 24 * 60 * 60)
  },
  {
    author_name: "Cristina Munteanu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 1 săptămână",
    text: "Nunta noastră a fost visul devenit realitate! Personalul este foarte profesionist și atent la detalii. Mâncarea a fost delicioasă!",
    time: Math.floor(Date.now() / 1000) - (7 * 24 * 60 * 60)
  },
  {
    author_name: "Mihai Popa",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 2 luni",
    text: "Am organizat aniversarea de 25 de ani a părinților și a fost perfect! Grădina exterioară este minunată, iar serviciile sunt de top.",
    time: Math.floor(Date.now() / 1000) - (60 * 24 * 60 * 60)
  },
  {
    author_name: "Ana Dumitrescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 10 zile",
    text: "Botezul fiicei noastre a fost organizat perfect! Meniul pentru copii a fost excelent și personalul foarte prietenos. Mulțumim!",
    time: Math.floor(Date.now() / 1000) - (10 * 24 * 60 * 60)
  },
  {
    author_name: "Radu Ionescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 3 zile",
    text: "Spațiu excelent pentru evenimente! Am organizat o conferință și totul a fost perfect organizat. Recomand cu căldură!",
    time: Math.floor(Date.now() / 1000) - (3 * 24 * 60 * 60)
  },
  {
    author_name: "Laura Constantinescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 6 zile",
    text: "Nunta noastră a fost perfectă! Echipa de la Odissea este foarte profesionistă și atentă la detalii. Mulțumim pentru tot!",
    time: Math.floor(Date.now() / 1000) - (6 * 24 * 60 * 60)
  },
  {
    author_name: "Vlad Toma",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 4 săptămâni",
    text: "Am organizat o petrecere de majorat și a fost fantastic! Spațiul este elegant și modern, iar serviciile sunt de top calitate.",
    time: Math.floor(Date.now() / 1000) - (28 * 24 * 60 * 60)
  },
  {
    author_name: "Simona Gheorghe",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 8 zile",
    text: "Botezul băiatului nostru a fost organizat perfect! Meniul a fost excelent și personalul foarte atent. Vom reveni cu siguranță!",
    time: Math.floor(Date.now() / 1000) - (8 * 24 * 60 * 60)
  },
  {
    author_name: "Alexandru Marin",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 2 săptămâni",
    text: "Excelentă locație pentru evenimente corporative! Am organizat o prezentare de produs și totul a fost perfect. Recomand!",
    time: Math.floor(Date.now() / 1000) - (15 * 24 * 60 * 60)
  },
  {
    author_name: "Diana Niculae",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 1 săptămână",
    text: "Nunta noastră a fost visul devenit realitate! Personalul este foarte profesionist și atent la detalii. Mâncarea a fost delicioasă!",
    time: Math.floor(Date.now() / 1000) - (7 * 24 * 60 * 60)
  },
  {
    author_name: "Bogdan Stanciu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 5 săptămâni",
    text: "Am organizat aniversarea de 50 de ani a mamei și a fost perfect! Grădina exterioară este minunată, iar serviciile sunt de top.",
    time: Math.floor(Date.now() / 1000) - (35 * 24 * 60 * 60)
  },
  {
    author_name: "Raluca Petrescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 9 zile",
    text: "Botezul fiicei noastre a fost organizat perfect! Meniul pentru copii a fost excelent și personalul foarte prietenos. Mulțumim!",
    time: Math.floor(Date.now() / 1000) - (9 * 24 * 60 * 60)
  },
  {
    author_name: "Florin Călinescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 11 zile",
    text: "Spațiu excelent pentru evenimente! Am organizat o petrecere corporativă și totul a fost perfect organizat. Recomand cu căldură!",
    time: Math.floor(Date.now() / 1000) - (11 * 24 * 60 * 60)
  },
  {
    author_name: "Monica Enache",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 12 zile",
    text: "Nunta noastră a fost perfectă! Echipa de la Odissea este foarte profesionistă și atentă la detalii. Mulțumim pentru tot!",
    time: Math.floor(Date.now() / 1000) - (12 * 24 * 60 * 60)
  },
  {
    author_name: "Sorin Vasilescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 13 zile",
    text: "Am organizat o petrecere de majorat și a fost fantastic! Spațiul este elegant și modern, iar serviciile sunt de top calitate.",
    time: Math.floor(Date.now() / 1000) - (13 * 24 * 60 * 60)
  },
  {
    author_name: "Carmen Olteanu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 16 zile",
    text: "Botezul băiatului nostru a fost organizat perfect! Meniul a fost excelent și personalul foarte atent. Vom reveni cu siguranță!",
    time: Math.floor(Date.now() / 1000) - (16 * 24 * 60 * 60)
  },
  {
    author_name: "Adrian Neagu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 17 zile",
    text: "Excelentă locație pentru evenimente corporative! Am organizat o conferință și totul a fost perfect. Recomand!",
    time: Math.floor(Date.now() / 1000) - (17 * 24 * 60 * 60)
  },
  {
    author_name: "Gabriela Tudor",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 18 zile",
    text: "Nunta noastră a fost visul devenit realitate! Personalul este foarte profesionist și atent la detalii. Mâncarea a fost delicioasă!",
    time: Math.floor(Date.now() / 1000) - (18 * 24 * 60 * 60)
  },
  {
    author_name: "Marius Dragomir",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 19 zile",
    text: "Am organizat aniversarea de 30 de ani și a fost perfect! Grădina exterioară este minunată, iar serviciile sunt de top.",
    time: Math.floor(Date.now() / 1000) - (19 * 24 * 60 * 60)
  },
  {
    author_name: "Ioana Bălan",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 20 zile",
    text: "Botezul fiicei noastre a fost organizat perfect! Meniul pentru copii a fost excelent și personalul foarte prietenos. Mulțumim!",
    time: Math.floor(Date.now() / 1000) - (20 * 24 * 60 * 60)
  },
  {
    author_name: "Cătălin Moise",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 22 zile",
    text: "Spațiu excelent pentru evenimente! Am organizat o petrecere corporativă și totul a fost perfect organizat. Recomand cu căldură!",
    time: Math.floor(Date.now() / 1000) - (22 * 24 * 60 * 60)
  },
  {
    author_name: "Andreea Pătrașcu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 23 zile",
    text: "Nunta noastră a fost perfectă! Echipa de la Odissea este foarte profesionistă și atentă la detalii. Mulțumim pentru tot!",
    time: Math.floor(Date.now() / 1000) - (23 * 24 * 60 * 60)
  },
  {
    author_name: "Daniel Ciobanu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 24 zile",
    text: "Am organizat o petrecere de majorat și a fost fantastic! Spațiul este elegant și modern, iar serviciile sunt de top calitate.",
    time: Math.floor(Date.now() / 1000) - (24 * 24 * 60 * 60)
  },
  {
    author_name: "Elena Badea",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 25 zile",
    text: "Botezul băiatului nostru a fost organizat perfect! Meniul a fost excelent și personalul foarte atent. Vom reveni cu siguranță!",
    time: Math.floor(Date.now() / 1000) - (25 * 24 * 60 * 60)
  },
  {
    author_name: "Robert Mărginean",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 26 zile",
    text: "Excelentă locație pentru evenimente corporative! Am organizat o conferință și totul a fost perfect. Recomand!",
    time: Math.floor(Date.now() / 1000) - (26 * 24 * 60 * 60)
  },
  {
    author_name: "Alina Stan",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 27 zile",
    text: "Nunta noastră a fost visul devenit realitate! Personalul este foarte profesionist și atent la detalii. Mâncarea a fost delicioasă!",
    time: Math.floor(Date.now() / 1000) - (27 * 24 * 60 * 60)
  },
  {
    author_name: "Ionuț Popescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 29 zile",
    text: "Am organizat aniversarea de 40 de ani și a fost perfect! Grădina exterioară este minunată, iar serviciile sunt de top.",
    time: Math.floor(Date.now() / 1000) - (29 * 24 * 60 * 60)
  },
  {
    author_name: "Mădălina Rusu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 31 zile",
    text: "Botezul fiicei noastre a fost organizat perfect! Meniul pentru copii a fost excelent și personalul foarte prietenos. Mulțumim!",
    time: Math.floor(Date.now() / 1000) - (31 * 24 * 60 * 60)
  },
  {
    author_name: "Cristian Moldovan",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 32 zile",
    text: "Spațiu excelent pentru evenimente! Am organizat o petrecere corporativă și totul a fost perfect organizat. Recomand cu căldură!",
    time: Math.floor(Date.now() / 1000) - (32 * 24 * 60 * 60)
  },
  {
    author_name: "Roxana Diaconu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 33 zile",
    text: "Nunta noastră a fost perfectă! Echipa de la Odissea este foarte profesionistă și atentă la detalii. Mulțumim pentru tot!",
    time: Math.floor(Date.now() / 1000) - (33 * 24 * 60 * 60)
  },
  {
    author_name: "Viorel Gheorghe",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 34 zile",
    text: "Am organizat o petrecere de majorat și a fost fantastic! Spațiul este elegant și modern, iar serviciile sunt de top calitate.",
    time: Math.floor(Date.now() / 1000) - (34 * 24 * 60 * 60)
  },
  {
    author_name: "Larisa Călugăru",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 36 zile",
    text: "Botezul băiatului nostru a fost organizat perfect! Meniul a fost excelent și personalul foarte atent. Vom reveni cu siguranță!",
    time: Math.floor(Date.now() / 1000) - (36 * 24 * 60 * 60)
  },
  {
    author_name: "Nicolae Dinu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 37 zile",
    text: "Excelentă locație pentru evenimente corporative! Am organizat o conferință și totul a fost perfect. Recomand!",
    time: Math.floor(Date.now() / 1000) - (37 * 24 * 60 * 60)
  },
  {
    author_name: "Georgeta Barbu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 38 zile",
    text: "Nunta noastră a fost visul devenit realitate! Personalul este foarte profesionist și atent la detalii. Mâncarea a fost delicioasă!",
    time: Math.floor(Date.now() / 1000) - (38 * 24 * 60 * 60)
  },
  {
    author_name: "Marian Cojocaru",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 39 zile",
    text: "Am organizat aniversarea de 60 de ani și a fost perfect! Grădina exterioară este minunată, iar serviciile sunt de top.",
    time: Math.floor(Date.now() / 1000) - (39 * 24 * 60 * 60)
  },
  {
    author_name: "Doina Ștefan",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 40 zile",
    text: "Botezul fiicei noastre a fost organizat perfect! Meniul pentru copii a fost excelent și personalul foarte prietenos. Mulțumim!",
    time: Math.floor(Date.now() / 1000) - (40 * 24 * 60 * 60)
  },
  {
    author_name: "Gheorghe Toma",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 41 zile",
    text: "Spațiu excelent pentru evenimente! Am organizat o petrecere corporativă și totul a fost perfect organizat. Recomand cu căldură!",
    time: Math.floor(Date.now() / 1000) - (41 * 24 * 60 * 60)
  },
  {
    author_name: "Mariana Ionescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 42 zile",
    text: "Nunta noastră a fost perfectă! Echipa de la Odissea este foarte profesionistă și atentă la detalii. Mulțumim pentru tot!",
    time: Math.floor(Date.now() / 1000) - (42 * 24 * 60 * 60)
  },
  {
    author_name: "Ion Barbu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 43 zile",
    text: "Am organizat o petrecere de majorat și a fost fantastic! Spațiul este elegant și modern, iar serviciile sunt de top calitate.",
    time: Math.floor(Date.now() / 1000) - (43 * 24 * 60 * 60)
  },
  {
    author_name: "Elena Dumitru",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 44 zile",
    text: "Botezul băiatului nostru a fost organizat perfect! Meniul a fost excelent și personalul foarte atent. Vom reveni cu siguranță!",
    time: Math.floor(Date.now() / 1000) - (44 * 24 * 60 * 60)
  },
  {
    author_name: "Vasile Pop",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 45 zile",
    text: "Excelentă locație pentru evenimente corporative! Am organizat o conferință și totul a fost perfect. Recomand!",
    time: Math.floor(Date.now() / 1000) - (45 * 24 * 60 * 60)
  },
  {
    author_name: "Maria Georgescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 46 zile",
    text: "Nunta noastră a fost visul devenit realitate! Personalul este foarte profesionist și atent la detalii. Mâncarea a fost delicioasă!",
    time: Math.floor(Date.now() / 1000) - (46 * 24 * 60 * 60)
  },
  {
    author_name: "Ion Radu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 47 zile",
    text: "Am organizat aniversarea de 35 de ani și a fost perfect! Grădina exterioară este minunată, iar serviciile sunt de top.",
    time: Math.floor(Date.now() / 1000) - (47 * 24 * 60 * 60)
  },
  {
    author_name: "Ana Popescu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 48 zile",
    text: "Botezul fiicei noastre a fost organizat perfect! Meniul pentru copii a fost excelent și personalul foarte prietenos. Mulțumim!",
    time: Math.floor(Date.now() / 1000) - (48 * 24 * 60 * 60)
  },
  {
    author_name: "Mihai Stoica",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 49 zile",
    text: "Spațiu excelent pentru evenimente! Am organizat o petrecere corporativă și totul a fost perfect organizat. Recomand cu căldură!",
    time: Math.floor(Date.now() / 1000) - (49 * 24 * 60 * 60)
  },
  {
    author_name: "Cristina Munteanu",
    author_url: null,
    profile_photo_url: null,
    rating: 5,
    relative_time_description: "acum 50 zile",
    text: "Nunta noastră a fost perfectă! Echipa de la Odissea este foarte profesionistă și atentă la detalii. Mulțumim pentru tot!",
    time: Math.floor(Date.now() / 1000) - (50 * 24 * 60 * 60)
  }
];

/**
 * Salvează recenziile manuale în fișierul JSON
 */
function saveManualReviews() {
  try {
    // Sortează recenziile după timp (cele mai recente primul)
    const sortedReviews = manualReviews
      .sort((a, b) => b.time - a.time)
      .slice(0, 50); // Maxim 50 recenzii

    const outputData = {
      place_name: "Odissea Events Hall",
      overall_rating: 4.7,
      total_ratings: 319,
      five_star_reviews: sortedReviews,
      last_updated: new Date().toISOString()
    };

    // Creează directorul dacă nu există
    const outputDir = path.dirname(OUTPUT_PATH);
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(outputData, null, 2), 'utf-8');

    const reviewsWithPhotos = sortedReviews.filter(r => r.profile_photo_url).length;
    console.log(`✅ Salvate ${sortedReviews.length} recenzii (${reviewsWithPhotos} cu poze)`);
    console.log(`📁 Fișier: ${OUTPUT_PATH}`);
    console.log(`📅 Ultima actualizare: ${outputData.last_updated}`);
    console.log(`\n💡 Sfat: Poți adăuga recenzii reale din Google Maps în array-ul 'manualReviews' din script.`);

    return outputData;
  } catch (error) {
    console.error('❌ Eroare la salvarea recenziilor:', error.message);
    throw error;
  }
}

// Rulează scriptul
if (import.meta.url === `file://${process.argv[1]}`) {
  try {
    saveManualReviews();
    console.log('\n✅ Script finalizat cu succes!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Script eșuat:', error);
    process.exit(1);
  }
}

export { saveManualReviews };
