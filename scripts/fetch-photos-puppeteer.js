/**
 * Script pentru preluarea automată a pozelor de profil din Google Maps
 * Folosește Puppeteer pentru a accesa Google Maps și a extrage pozele
 */

import puppeteer from 'puppeteer';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const REVIEWS_PATH = path.join(__dirname, '../src/data/google-reviews.json');
const GOOGLE_MAPS_URL = 'https://www.google.com/maps/place/Odissea+Events+Hall/@45.791234,24.0718109,16z/data=!4m15!1m8!3m7!1s0x474c42a33f8e6457:0xdc43bcf0fb091d0b!2sStr.+L!3b1!8m2!3d45.7917064!4d24.0743813!16s%2Fg%2F11v9sx31sz!3m5!1s0x474c67f7379e20b1:0x885fe6312c4ee38e!8m2!3d45.7889667!4d24.0751205!16s%2Fg%2F11gcj6_jlf?entry=ttu';

async function fetchPhotosWithPuppeteer() {
  let browser;
  try {
    const reviewsData = JSON.parse(fs.readFileSync(REVIEWS_PATH, 'utf-8'));
    
    console.log('🚀 Lansând browser pentru a prelua pozele...');
    
    browser = await puppeteer.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-blink-features=AutomationControlled']
    });
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    console.log('📡 Accesând Google Maps...');
    await page.goto(GOOGLE_MAPS_URL, { waitUntil: 'networkidle0', timeout: 60000 });
    
    // Așteaptă să se încarce complet pagina
    await new Promise(resolve => setTimeout(resolve, 10000));
    
    // Face screenshot pentru debugging
    await page.screenshot({ path: 'debug-google-maps.png', fullPage: true });
    console.log('📸 Screenshot salvat: debug-google-maps.png');
    
    // Click pe butonul de recenzii dacă există
    try {
      // Încearcă mai multe selectoare pentru butonul de recenzii
      const reviewButtonSelectors = [
        'button[data-value="Reviews"]',
        'button[aria-label*="Review"]',
        'button[aria-label*="review"]',
        '[role="tab"][aria-label*="Review"]',
        '[role="tab"][aria-label*="review"]',
        'button:has-text("Reviews")',
        'button:has-text("Recenzii")'
      ];
      
      let clicked = false;
      for (const selector of reviewButtonSelectors) {
        try {
          await page.waitForSelector(selector, { timeout: 3000 });
          await page.click(selector);
          clicked = true;
          console.log(`✅ Click pe butonul de recenzii: ${selector}`);
          break;
        } catch (e) {
          // Continuă cu următorul selector
        }
      }
      
      if (clicked) {
        await new Promise(resolve => setTimeout(resolve, 5000));
      } else {
        console.log('⚠️  Butonul de recenzii nu a fost găsit, continuăm...');
      }
    } catch (e) {
      console.log('⚠️  Eroare la click pe butonul de recenzii:', e.message);
    }
    
    // Scroll pentru a încărca mai multe recenzii
    for (let i = 0; i < 10; i++) {
      await page.evaluate(() => {
        // Găsește secțiunea de recenzii
        const reviewsSection = document.querySelector('[aria-label*="review"]') || 
                              document.querySelector('[aria-label*="Review"]') ||
                              document.querySelector('[class*="review"]') ||
                              document.querySelector('[class*="Review"]') ||
                              document.querySelector('[data-section-id*="reviews"]');
        
        if (reviewsSection) {
          reviewsSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        
        // Scroll în pagină
        window.scrollBy(0, 800);
      });
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
    
    // Extrage toate pozele și numele din pagină - abordare mai agresivă
    const reviewsWithPhotos = await page.evaluate(() => {
      const reviews = [];
      
      // Găsește toate containerele de recenzii
      const reviewContainers = Array.from(document.querySelectorAll('[class*="review"], [class*="Review"], [data-review-id], [aria-label*="review"], [aria-label*="Review"]'));
      
      reviewContainers.forEach(container => {
        try {
          // Găsește poza de profil în container
          const profileImg = container.querySelector('img[src*="googleusercontent.com"], img[src*="lh3.google"], img[alt*="profile"], img[class*="avatar"], img[class*="photo"]');
          
          if (profileImg && profileImg.src) {
            const imgSrc = profileImg.src;
            
            // Verifică dacă e o poză de profil validă
            if (!imgSrc.includes('maps.googleapis.com') && 
                !imgSrc.includes('streetview') &&
                !imgSrc.includes('logo') &&
                !imgSrc.includes('icon') &&
                (imgSrc.includes('googleusercontent.com') || imgSrc.includes('lh3.google'))) {
              
              // Găsește numele reviewerului
              const nameElement = container.querySelector('[class*="name"], [class*="author"], h3, h4, strong, b, span[aria-label*="name"]');
              let authorName = null;
              
              if (nameElement) {
                authorName = nameElement.textContent?.trim();
              } else {
                // Caută în toate elementele text din container
                const allTextElements = container.querySelectorAll('span, div, a, p');
                for (const el of allTextElements) {
                  const text = el.textContent?.trim();
                  if (text && text.length > 2 && text.length < 50 && 
                      text.split(' ').length >= 1 && text.split(' ').length <= 4 &&
                      !text.includes('review') && !text.includes('Review') && 
                      !text.includes('star') && !text.includes('Star') &&
                      !text.includes('ago') && !text.includes('acum') &&
                      !text.match(/^\d+$/) && !text.match(/^\d+\s*(zile|days|weeks|months|years|săptămâni|luni|ani)/i) &&
                      !text.includes('★') && !text.includes('☆')) {
                    authorName = text;
                    break;
                  }
                }
              }
              
              if (authorName && imgSrc) {
                // Curăță URL-ul
                let photoUrl = imgSrc.split('&')[0].split('?')[0];
                
                reviews.push({ 
                  author_name: authorName, 
                  profile_photo_url: photoUrl
                });
              }
            }
          }
        } catch (e) {
          // Ignoră erorile
        }
      });
      
      // Elimină duplicatele
      const uniqueReviews = [];
      const seenNames = new Set();
      reviews.forEach(r => {
        if (!seenNames.has(r.author_name)) {
          seenNames.add(r.author_name);
          uniqueReviews.push(r);
        }
      });
      
      return uniqueReviews;
    });
    
    console.log(`📸 Găsite ${reviewsWithPhotos.length} recenzii cu poze`);
    
    // Mapăm pozele la recenzii existente
    const photoMap = {};
    reviewsWithPhotos.forEach(r => {
      photoMap[r.author_name] = r.profile_photo_url;
    });
    
    let updated = 0;
    reviewsData.five_star_reviews.forEach((review) => {
      if (photoMap[review.author_name] && !review.profile_photo_url) {
        review.profile_photo_url = photoMap[review.author_name];
        updated++;
        console.log(`✅ ${review.author_name}: ${photoMap[review.author_name].substring(0, 60)}...`);
      }
    });
    
    fs.writeFileSync(REVIEWS_PATH, JSON.stringify(reviewsData, null, 2), 'utf-8');
    
    console.log(`\n✅ Actualizate ${updated} poze de profil`);
    console.log(`📁 Fișier: ${REVIEWS_PATH}`);
    
    await browser.close();
    return reviewsData;
  } catch (error) {
    if (browser) await browser.close();
    console.error('❌ Eroare:', error.message);
    throw error;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fetchPhotosWithPuppeteer()
    .then(() => {
      console.log('\n✅ Script finalizat!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Script eșuat:', error);
      process.exit(1);
    });
}

export { fetchPhotosWithPuppeteer };

