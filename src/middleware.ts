/**
 * Trailing-slash redirect: any request without trailing slash (except root, assets, special files)
 * redirects to the trailing version. Preserves querystring.
 * - Dev/preview: 302 to avoid aggressive caching during development.
 * - Production (Vercel): use vercel.json 301 redirects; middleware runs in preview.
 */
import { defineMiddleware } from 'astro:middleware';

const ASSET_EXTENSIONS = new Set([
  'css', 'js', 'map', 'png', 'jpg', 'jpeg', 'webp', 'svg', 'ico', 'txt', 'xml', 'json',
  'woff', 'woff2', 'ttf', 'otf', 'eot', 'pdf', 'webmanifest'
]);

const SPECIAL_PATHS = new Set([
  '/robots.txt',
  '/sitemap.xml',
  '/sitemap-index.xml',
  '/favicon',
  '/site.webmanifest'
]);

function isAssetOrSpecial(pathname: string): boolean {
  if (pathname.startsWith('/_astro/')) return true;
  if (SPECIAL_PATHS.has(pathname)) return true;
  if (pathname.startsWith('/favicon') || pathname.startsWith('/site.webmanifest')) return true;
  const lastSegment = pathname.split('/').filter(Boolean).pop() || '';
  const ext = lastSegment.includes('.') ? lastSegment.split('.').pop()!.toLowerCase() : '';
  if (ASSET_EXTENSIONS.has(ext)) return true;
  return false;
}

export const onRequest = defineMiddleware((context, next) => {
  const url = context.url;
  const pathname = url.pathname;

  // Root: no redirect
  if (pathname === '/') return next();

  // Already has trailing slash
  if (pathname.endsWith('/')) return next();

  // Vite dev / internal: never redirect (HMR, source modules)
  if (pathname.startsWith('/@vite/') || pathname.startsWith('/src/')) return next();

  // Static assets: never redirect (logo, fonts, etc.)
  if (pathname.startsWith('/images/') || pathname.startsWith('/fonts/')) return next();

  // Assets and special files: do not redirect
  if (isAssetOrSpecial(pathname)) return next();

  const statusCode = import.meta.env?.DEV ? 302 : 301;
  const newPath = pathname + '/';
  const search = url.search;
  const redirectPath = search ? `${newPath}${search}` : newPath;
  const redirectUrl = new URL(redirectPath, url.origin).href;

  return new Response(null, {
    status: statusCode,
    headers: { Location: redirectUrl }
  });
});
