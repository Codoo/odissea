#!/usr/bin/env node

/**
 * Script pentru descărcarea automată a fonturilor premium de pe Google Fonts CDN
 * Fonturi: Montserrat (sans-serif) + Cormorant Garamond (serif)
 * 
 * Rulare: node scripts/download-fonts.js
 */

import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const fontsDir = path.join(__dirname, '../public/fonts');

// Creează directorul dacă nu există
if (!fs.existsSync(fontsDir)) {
  fs.mkdirSync(fontsDir, { recursive: true });
}

// Configurație fonturi - folosim Google Fonts API pentru a obține URL-urile corecte
const fontConfigs = [
  {
    family: 'Poppins',
    weights: [300, 400, 500, 600, 700],
    styles: ['normal'],
    files: {
      300: 'Poppins-Light.woff2',
      400: 'Poppins-Regular.woff2',
      500: 'Poppins-Medium.woff2',
      600: 'Poppins-SemiBold.woff2',
      700: 'Poppins-Bold.woff2',
    }
  }
];

function fetchCSS(family, weights, styles) {
  return new Promise((resolve, reject) => {
    const hasItalic = styles.includes('italic');
    let url;
    
    if (hasItalic && styles.includes('normal')) {
      // Ambele stiluri
      const normalWeights = weights.join(';');
      const italicWeights = weights.join(';');
      url = `https://fonts.googleapis.com/css2?family=${family}:ital,wght@0,${normalWeights};1,${italicWeights}&display=swap`;
    } else if (hasItalic) {
      // Doar italic
      const weightsStr = weights.join(';');
      url = `https://fonts.googleapis.com/css2?family=${family}:ital,wght@1,${weightsStr}&display=swap`;
    } else {
      // Doar normal
      const weightsStr = weights.join(';');
      url = `https://fonts.googleapis.com/css2?family=${family}:wght@${weightsStr}&display=swap`;
    }
    
    https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      }
    }, (response) => {
      let data = '';
      response.on('data', (chunk) => { data += chunk; });
      response.on('end', () => {
        if (response.statusCode === 200) {
          resolve(data);
        } else {
          reject(new Error(`HTTP ${response.statusCode}`));
        }
      });
    }).on('error', reject);
  });
}

function extractFontUrls(css, familyName) {
  const urls = {};
  const regex = /@font-face\s*\{([^}]+)\}/g;
  let match;
  
  while ((match = regex.exec(css)) !== null) {
    const fontFace = match[1];
    const weightMatch = fontFace.match(/font-weight:\s*(\d+)/);
    const styleMatch = fontFace.match(/font-style:\s*(italic|normal)/);
    const urlMatch = fontFace.match(/url\(([^)]+)\)/);
    
    if (weightMatch && urlMatch) {
      const weight = parseInt(weightMatch[1]);
      const style = styleMatch ? styleMatch[1] : 'normal';
      const url = urlMatch[1].replace(/['"]/g, '');
      
      const key = style === 'italic' ? `${weight}italic` : weight;
      urls[key] = url;
    }
  }
  
  return urls;
}

function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadFile(response.headers.location, filepath)
          .then(resolve)
          .catch(reject);
      }
      
      if (response.statusCode !== 200) {
        return reject(new Error(`HTTP ${response.statusCode}`));
      }
      
      const fileStream = fs.createWriteStream(filepath);
      response.pipe(fileStream);
      
      fileStream.on('finish', () => {
        fileStream.close();
        resolve();
      });
      
      fileStream.on('error', (err) => {
        fs.unlink(filepath, () => {});
        reject(err);
      });
    }).on('error', reject);
  });
}

async function downloadFonts() {
  console.log('📥 Descărcare fonturi premium de pe Google Fonts...\n');
  
  const allFonts = [];
  
  // Obține URL-urile pentru fiecare font
  for (const config of fontConfigs) {
    try {
      process.stdout.write(`🔍 Obținere URL-uri pentru ${config.family.replace('+', ' ')}... `);
      const css = await fetchCSS(config.family, config.weights, config.styles);
      const urls = extractFontUrls(css, config.family);
      
      // Creează lista de fonturi de descărcat
      for (const [key, url] of Object.entries(urls)) {
        const filename = config.files[key];
        if (filename) {
          allFonts.push({ filename, url, family: config.family });
        }
      }
      console.log('✅');
    } catch (error) {
      console.log(`❌ Eroare: ${error.message}`);
    }
  }
  
  if (allFonts.length === 0) {
    console.log('\n❌ Nu s-au putut obține URL-urile fonturilor. Verifică conexiunea la internet.\n');
    return;
  }
  
  console.log(`\n📦 Descărcare ${allFonts.length} fișiere font...\n`);
  
  let successCount = 0;
  let errorCount = 0;
  
  for (const font of allFonts) {
    const filepath = path.join(fontsDir, font.filename);
    
    // Skip dacă fișierul există deja
    if (fs.existsSync(filepath)) {
      console.log(`⏭️  ${font.filename} - deja există, skip`);
      successCount++;
      continue;
    }
    
    try {
      process.stdout.write(`⬇️  ${font.filename}... `);
      await downloadFile(font.url, filepath);
      const stats = fs.statSync(filepath);
      console.log(`✅ (${(stats.size / 1024).toFixed(2)} KB)`);
      successCount++;
    } catch (error) {
      console.log(`❌ Eroare: ${error.message}`);
      errorCount++;
    }
  }
  
  console.log(`\n📊 Rezumat:`);
  console.log(`   ✅ Descărcate cu succes: ${successCount}/${allFonts.length}`);
  if (errorCount > 0) {
    console.log(`   ❌ Erori: ${errorCount}`);
  }
  
  if (successCount === allFonts.length) {
    console.log(`\n🎉 Toate fonturile au fost descărcate cu succes!`);
    console.log(`\n📝 Fonturi disponibile:`);
    console.log(`   • Poppins (sans-serif elegant și premium) - pentru body text și headings`);
    console.log(`\n✨ Site-ul va folosi acum fontul premium Poppins!\n`);
  } else if (successCount > 0) {
    console.log(`\n⚠️  Unele fonturi nu au putut fi descărcate. Verifică conexiunea și încearcă din nou.\n`);
  }
}

// Rulează scriptul
downloadFonts().catch((error) => {
  console.error('❌ Eroare fatală:', error);
  process.exit(1);
});
