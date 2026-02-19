export interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noindex?: boolean;
}

export function generateSEOTags(props: SEOProps) {
  const {
    title,
    description,
    canonical,
    ogImage = '/images/opengraph.webp',
    ogType = 'website',
    noindex = false
  } = props;

  const siteUrl = 'https://odissea-events.ro';
  const fullTitle = title.length > 60 ? title.substring(0, 57) + '...' : title;
  const fullDescription = description.length > 160 ? description.substring(0, 157) + '...' : description;
  
  // Ensure canonical URL doesn't include query parameters (fbclid, utm_*, etc.)
  let canonicalPath = canonical || '/';
  if (canonicalPath.includes('?')) {
    canonicalPath = canonicalPath.split('?')[0];
  }
  // Trailing slash canonical (Google-preferred for this project)
  if (canonicalPath !== '/' && !canonicalPath.endsWith('/')) {
    canonicalPath = canonicalPath + '/';
  }
  const canonicalUrl = `${siteUrl}${canonicalPath}`;
  const ogImageUrl = ogImage.startsWith('http') ? ogImage : `${siteUrl}${ogImage}`;

  return {
    title: fullTitle,
    description: fullDescription,
    canonical: canonicalUrl,
    ogImage: ogImageUrl,
    ogType,
    noindex
  };
}

