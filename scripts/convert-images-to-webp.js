/**
 * Script pentru conversia imaginilor în format WebP
 * 
 * Acest script:
 * 1. Mută pozele vechi din public/images în public/images/old
 * 2. Convertește toate pozele din folderul poze/ în WebP
 * 3. Organizează pozele convertite în public/images/
 * 
 * Necesită: sharp (npm install sharp)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

let sharp;
try {
  const sharpModule = await import('sharp');
  sharp = sharpModule.default;
} catch (e) {
  console.error('❌ Sharp nu este instalat!');
  console.log('📦 Instalează sharp cu: npm install sharp');
  process.exit(1);
}

const ROOT_DIR = path.join(__dirname, '..');
const POZE_DIR = path.join(ROOT_DIR, 'poze');
const POZE_OLD_DIR = path.join(POZE_DIR, 'old');
const PUBLIC_IMAGES_DIR = path.join(ROOT_DIR, 'public', 'images');
const OLD_IMAGES_DIR = path.join(PUBLIC_IMAGES_DIR, 'old');

// Extensii de imagini acceptate
const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.JPG', '.JPEG', '.PNG'];

/**
 * Creează directorul dacă nu există
 */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Creat director: ${dirPath}`);
  }
}

/**
 * Mută pozele vechi în folderul old
 */
function moveOldImages() {
  console.log('\n📦 Mutare poze vechi în folderul old...');
  
  ensureDir(OLD_IMAGES_DIR);
  
  let movedCount = 0;
  
  function processDirectory(dir) {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    
    items.forEach(item => {
      const fullPath = path.join(dir, item.name);
      
      // Skip folderul old
      if (fullPath === OLD_IMAGES_DIR) {
        return;
      }
      
      if (item.isDirectory()) {
        processDirectory(fullPath);
      } else if (item.isFile()) {
        const ext = path.extname(item.name);
        if (IMAGE_EXTENSIONS.includes(ext)) {
          const relativePath = path.relative(PUBLIC_IMAGES_DIR, fullPath);
          const destPath = path.join(OLD_IMAGES_DIR, relativePath);
          const destDir = path.dirname(destPath);
          
          ensureDir(destDir);
          
          fs.renameSync(fullPath, destPath);
          movedCount++;
          console.log(`📦 Mutat: ${relativePath} -> old/${relativePath}`);
        }
      }
    });
  }
  
  // Procesează toate subdirectoarele din public/images
  if (fs.existsSync(PUBLIC_IMAGES_DIR)) {
    processDirectory(PUBLIC_IMAGES_DIR);
  }
  
  console.log(`✅ Mutate ${movedCount} poze vechi în ${OLD_IMAGES_DIR}`);
}

/**
 * Convertește o imagine în WebP
 */
async function convertToWebP(inputPath, outputPath, quality = 85) {
  try {
    await sharp(inputPath)
      .webp({ quality })
      .toFile(outputPath);
    return true;
  } catch (error) {
    console.error(`❌ Eroare la conversia ${inputPath}:`, error.message);
    return false;
  }
}

/**
 * Procesează folderul poze/ și convertește toate imaginile
 */
async function processPozeFolder() {
  console.log('\n🖼️  Procesare folder poze/...');
  
  if (!fs.existsSync(POZE_DIR)) {
    console.log(`⚠️  Folderul ${POZE_DIR} nu există!`);
    return;
  }
  
  // Creează folderul poze/old dacă nu există
  ensureDir(POZE_OLD_DIR);
  
  let convertedCount = 0;
  let skippedCount = 0;
  let errorCount = 0;
  let movedCount = 0;
  
  /**
   * Procesează recursiv un director
   */
  async function processDirectory(dir, baseDir = POZE_DIR) {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const item of items) {
      const fullPath = path.join(dir, item.name);
      
      // Skip folderul old
      if (fullPath === POZE_OLD_DIR || path.relative(POZE_DIR, fullPath).startsWith('old')) {
        return;
      }
      
      if (item.isDirectory()) {
        await processDirectory(fullPath, baseDir);
      } else if (item.isFile()) {
        const ext = path.extname(item.name);
        if (IMAGE_EXTENSIONS.includes(ext)) {
          const relativePath = path.relative(baseDir, fullPath);
          const nameWithoutExt = path.basename(item.name, ext);
          const dirRelative = path.dirname(relativePath);
          
          // Determină folderul de destinație bazat pe structura poze/
          let destDir;
          if (dirRelative === '.') {
            // Poze în root-ul folderului poze/ merg în images/
            destDir = PUBLIC_IMAGES_DIR;
          } else {
            // Păstrează structura de directoare
            destDir = path.join(PUBLIC_IMAGES_DIR, dirRelative);
          }
          
          ensureDir(destDir);
          
          const outputPath = path.join(destDir, `${nameWithoutExt}.webp`);
          
          // Verifică dacă există deja și dacă fișierul sursă este mai nou
          if (fs.existsSync(outputPath)) {
            const sourceStats = fs.statSync(fullPath);
            const destStats = fs.statSync(outputPath);
            
            // Dacă fișierul sursă este mai nou decât cel convertit, reconvertește
            if (sourceStats.mtime > destStats.mtime) {
              console.log(`🔄 Reconversie: ${relativePath} (fișier sursă mai nou)`);
              const success = await convertToWebP(fullPath, outputPath);
              if (success) {
                convertedCount++;
                
                // Mută poza originală în poze/old după reconversie
                const oldDestPath = path.join(POZE_OLD_DIR, relativePath);
                const oldDestDir = path.dirname(oldDestPath);
                ensureDir(oldDestDir);
                
                try {
                  fs.renameSync(fullPath, oldDestPath);
                  movedCount++;
                  console.log(`   📦 Mutat original în: old/${relativePath}`);
                } catch (moveError) {
                  console.warn(`   ⚠️  Nu s-a putut muta ${relativePath}: ${moveError.message}`);
                }
              } else {
                errorCount++;
              }
              continue;
            } else {
              console.log(`⏭️  Skip: ${outputPath} (există deja și este la zi)`);
              skippedCount++;
              continue;
            }
          }
          
          const success = await convertToWebP(fullPath, outputPath);
          if (success) {
            console.log(`✅ Convertit: ${relativePath} -> ${path.relative(PUBLIC_IMAGES_DIR, outputPath)}`);
            convertedCount++;
            
            // Mută poza originală în poze/old după conversie
            const oldDestPath = path.join(POZE_OLD_DIR, relativePath);
            const oldDestDir = path.dirname(oldDestPath);
            ensureDir(oldDestDir);
            
            try {
              fs.renameSync(fullPath, oldDestPath);
              movedCount++;
              console.log(`   📦 Mutat original în: old/${relativePath}`);
            } catch (moveError) {
              console.warn(`   ⚠️  Nu s-a putut muta ${relativePath}: ${moveError.message}`);
            }
          } else {
            errorCount++;
          }
        }
      }
    }
  }
  
  await processDirectory(POZE_DIR);
  
  console.log('\n📊 Rezumat conversie:');
  console.log(`   ✅ Convertite: ${convertedCount}`);
  console.log(`   ⏭️  Sărite: ${skippedCount}`);
  console.log(`   📦 Mutate în old: ${movedCount}`);
  console.log(`   ❌ Erori: ${errorCount}`);
}

/**
 * Funcția principală
 */
async function main() {
  console.log('🚀 Început conversie imagini în WebP\n');
  
  // Pasul 1: Mută pozele vechi
  moveOldImages();
  
  // Pasul 2: Convertește pozele noi
  await processPozeFolder();
  
  console.log('\n✨ Conversie finalizată!');
}

// Rulează scriptul
main().catch((error) => {
  console.error('❌ Eroare fatală:', error);
  process.exit(1);
});
