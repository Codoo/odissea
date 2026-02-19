# Setup Fonturi Premium

## Combinație Fonturi Selectată

Pentru un aspect **premium, lux și opulent**, am ales următoarea combinație:

### Headings: **Cormorant Garamond**
- Serif clasic elegant
- Transmite lux și opulență
- Perfect pentru titluri și headings
- Weights: 300, 400, 500, 600, 700 (+ italic pentru 400)

### Body Text: **Montserrat**
- Sans-serif modern și rafinat
- Excelentă lizibilitate
- Aspect premium și profesional
- Weights: 300, 400, 500, 600, 700

## Descărcare Fonturi

### Opțiunea 1: Google Fonts Helper (Recomandat)

1. Accesează: https://google-webfonts-helper.herokuapp.com/fonts
2. Caută "Montserrat" și descarcă weights: 300, 400, 500, 600, 700
3. Caută "Cormorant Garamond" și descarcă weights: 300, 400, 500, 600, 700 (+ italic)
4. Extrage fișierele `.woff2` și plasează-le în `/public/fonts/`

### Opțiunea 2: Google Fonts Direct

1. Accesează: https://fonts.google.com/
2. Caută și selectează "Montserrat"
3. Selectează weights: 300, 400, 500, 600, 700
4. Descarcă și extrage `.woff2` files
5. Repetă pentru "Cormorant Garamond" (weights: 300, 400, 500, 600, 700 + italic)
6. Plasează toate fișierele în `/public/fonts/`

## Structura Fișierelor Necesare

```
public/fonts/
├── Montserrat-Light.woff2
├── Montserrat-Regular.woff2
├── Montserrat-Medium.woff2
├── Montserrat-SemiBold.woff2
├── Montserrat-Bold.woff2
├── CormorantGaramond-Light.woff2
├── CormorantGaramond-Regular.woff2
├── CormorantGaramond-Medium.woff2
├── CormorantGaramond-SemiBold.woff2
├── CormorantGaramond-Bold.woff2
└── CormorantGaramond-Italic.woff2
```

## Verificare

După ce ai plasat fonturile, verifică că:
- Toate fișierele sunt în format `.woff2`
- Numele fișierelor corespund exact cu cele din `font.css`
- Site-ul se încarcă fără erori de fonturi

## Note

- Fonturile sunt configurate cu `font-display: swap` pentru performanță optimă
- Fonturile sunt preload-ate în `<head>` pentru LCP mai bun
- Fallback-uri sunt configurate pentru cazul în care fonturile nu se încarcă

