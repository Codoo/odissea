import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import vercel from '@astrojs/vercel';

const ASSET_EXT_RE = /\\.(css|js|map|png|jpe?g|webp|svg|ico|txt|xml|json|woff2?|ttf|otf|eot|pdf|webmanifest)$/i;

function trailingSlashRedirectPlugin() {
  const handler = (req, res, next) => {
    const url = req.url?.split('?')[0] ?? '/';
    if (url === '/' || url.endsWith('/')) return next();
    if (url.startsWith('/_astro/') || url.startsWith('/__vite') || url.startsWith('/@vite/')) return next();
    if (url.startsWith('/src/') || url.startsWith('/images/') || url.startsWith('/fonts/')) return next();
    if (ASSET_EXT_RE.test(url)) return next();
    if (['/robots.txt', '/sitemap.xml', '/favicon', '/site.webmanifest'].some((p) => url === p || url.startsWith(p))) return next();
    const q = req.url?.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    const location = url + '/' + q;
    res.writeHead(302, { Location: location });
    res.end();
  };
  return {
    name: 'trailing-slash-redirect',
    // Run after Astro so our unshift runs after Astro's and we end up first in the stack
    configureServer(server) {
      return () => {
        server.middlewares.stack.unshift({ route: '', handle: handler });
      };
    },
  };
}

// https://astro.build/config
export default defineConfig({
  site: 'https://odissea-events.ro',
  trailingSlash: 'always',
  integrations: [tailwind()],
  output: 'static',
  adapter: vercel({
    mode: 'static',
    webAnalytics: {
      enabled: false
    }
  }),
  server: {
    host: true, // Ascultă pe toate interfețele (IPv4 și IPv6)
    port: 4321
  },
  vite: {
    plugins: [trailingSlashRedirectPlugin()],
    build: {
      cssMinify: true,
      minify: 'terser',
      cssCodeSplit: false // Keep CSS together for better caching
    }
  },
  compressHTML: true,
  devToolbar: {
    enabled: false
  }
});

