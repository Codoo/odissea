# OpenGraph Image Requirements

## Dimensiuni Corecte
- **Lățime**: 1200px
- **Înălțime**: 630px
- **Raport aspect**: 1.91:1
- **Format**: WebP (recomandat) sau PNG
- **Dimensiune fișier**: < 300KB (ideal < 200KB)

## Fișier Curent
- **Locație**: `public/images/opengraph.webp`
- **Dimensiuni actuale**: 4500x3000px (prea mari)
- **Acțiune necesară**: Redimensionare la 1200x630px

## Cum să creezi imaginea optimizată

### Opțiunea 1: Folosind ImageMagick (command line)
```bash
convert public/images/opengraph.webp -resize 1200x630^ -gravity center -extent 1200x630 public/images/opengraph-optimized.webp
```

### Opțiunea 2: Folosind Sharp (Node.js)
```bash
node -e "const sharp = require('sharp'); sharp('public/images/opengraph.webp').resize(1200, 630, { fit: 'cover', position: 'center' }).webp({ quality: 85 }).toFile('public/images/opengraph-optimized.webp');"
```

### Opțiunea 3: Folosind un editor grafic
1. Deschide `public/images/opengraph.webp` în Photoshop/GIMP/Figma
2. Redimensionează la 1200x630px
3. Exportă ca WebP cu calitate 85%
4. Înlocuiește fișierul original

## Conținut Recomandat
- Logo Odissea Events Hall
- Text: "Odissea Events Hall - Sală de evenimente premium în Sibiu"
- Design curat și profesional
- Culori brand (royal blue, gold)

## Verificare
După crearea imaginii, verifică:
- Dimensiunile sunt exact 1200x630px
- Fișierul este < 300KB
- Se încarcă corect la `/images/opengraph.webp`



