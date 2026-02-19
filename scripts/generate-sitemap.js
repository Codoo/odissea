#!/usr/bin/env node
/**
 * Generates a single sitemap.xml with all canonical URLs (trailing slash).
 * Run after: pnpm build / npm run build
 * Output: dist/sitemap.xml
 */

import fs from 'fs';
import path from 'path';

const SITE = 'https://odissea-events.ro';
const NOW = new Date().toISOString().slice(0, 19) + 'Z';

const urlEntries = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/contact/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/despre-noi/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/evenimente/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/evenimente/nunta-sibiu/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/evenimente/botez-sibiu/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/evenimente/evenimente-corporate-sibiu/', priority: '0.9', changefreq: 'weekly' },
  { loc: '/evenimente/club-edition-sibiu/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/evenimente/evenimente-in-aer-liber-sibiu/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/evenimente/petreceri-sibiu/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/evenimente/revelion-sibiu/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/evenimente/revelion-sibiu/2026/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/evenimente/evenimente-proprii/', priority: '0.8', changefreq: 'weekly' },
  { loc: '/galerie/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/gdpr/', priority: '0.3', changefreq: 'yearly' },
  { loc: '/informatie-legala/', priority: '0.3', changefreq: 'yearly' },
  { loc: '/pachete-meniuri/', priority: '0.8', changefreq: 'monthly' },
  { loc: '/politica-confidentialitate/', priority: '0.3', changefreq: 'yearly' },
  { loc: '/politica-cookies/', priority: '0.3', changefreq: 'yearly' },
  { loc: '/informatii-utile-evenimente-sibiu/', priority: '0.6', changefreq: 'monthly' },
  { loc: '/informatii-utile-evenimente-sibiu/7-lucruri-cand-alegi-sala-de-nunta/', priority: '0.6', changefreq: 'monthly' },
  { loc: '/informatii-utile-evenimente-sibiu/10-aspecte-inainte-de-semnarea-contractului-pentru-nunta/', priority: '0.6', changefreq: 'monthly' },
  { loc: '/setari-cookies/', priority: '0.3', changefreq: 'yearly' },
  { loc: '/termeni-conditii/', priority: '0.3', changefreq: 'yearly' },
];

const urlset = urlEntries
  .map(
    (e) =>
      `  <url>\n    <loc>${SITE}${e.loc}</loc>\n    <lastmod>${NOW}</lastmod>\n    <changefreq>${e.changefreq}</changefreq>\n    <priority>${e.priority}</priority>\n  </url>`
  )
  .join('\n');

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlset}
</urlset>
`;

const distPath = path.join(process.cwd(), 'dist', 'sitemap.xml');
fs.mkdirSync(path.dirname(distPath), { recursive: true });
fs.writeFileSync(distPath, xml, 'utf8');
console.log('Written:', distPath);
console.log('URLs:', urlEntries.length);
