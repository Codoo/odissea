export interface LocalBusinessSchema {
  '@context': string;
  '@type': string;
  name: string;
  alternateName?: string[];
  image?: string | string[];
  '@id': string;
  url: string;
  telephone: string[];
  email: string;
  address: {
    '@type': string;
    streetAddress: string;
    addressLocality: string;
    addressRegion?: string;
    postalCode: string;
    addressCountry: string;
  };
  geo?: {
    '@type': string;
    latitude: number;
    longitude: number;
  };
  openingHoursSpecification?: Array<{
    '@type': string;
    dayOfWeek: string[];
    opens: string;
    closes: string;
  }>;
  priceRange?: string;
  servesCuisine?: string | string[];
  aggregateRating?: {
    '@type': string;
    ratingValue: number;
    reviewCount: number;
    bestRating?: number;
    worstRating?: number;
  };
  sameAs?: string[];
}

export function generateLocalBusinessSchema(options?: { includeAggregateRating?: boolean }): LocalBusinessSchema {
  const { includeAggregateRating = false } = options || {};
  
  return {
    '@context': 'https://schema.org',
    '@type': 'EventVenue',
    '@id': 'https://odissea-events.ro/#organization',
    name: 'Odissea Events Hall',
    alternateName: [
      'Sala de nunta Sibiu',
      'Sali de nunti Sibiu',
      'Sali evenimente Sibiu',
      'Sali nunti Sibiu',
      'Sala nunti Sibiu',
      'Events Hall Sibiu',
      'Sala evenimente Sibiu',
      'Sala de evenimente Sibiu'
    ],
    image: [
      'https://odissea-events.ro/images/logos/logo-odissea-banner.webp',
      'https://odissea-events.ro/images/opengraph.webp'
    ],
    url: 'https://odissea-events.ro',
    telephone: ['+40748810637', '+40722375321', '+40744210769'],
    email: 'info@odissea-events.ro',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Strada L',
      addressLocality: 'Cristian',
      addressRegion: 'Sibiu',
      postalCode: '557085',
      addressCountry: 'RO'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 45.7889667,
      longitude: 24.0751205
    },
    priceRange: '$$',
    // servesCuisine este valid doar pentru Restaurant, nu pentru LocalBusiness/EventVenue
    // servesCuisine: ['Romanian', 'European'],
    ...(includeAggregateRating && {
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: 4.7,
      reviewCount: 331,
      bestRating: 5,
        worstRating: 1
      }
    }),
    sameAs: [
      'https://www.facebook.com/odisseaevents/',
      'https://www.instagram.com/odisseaeventshall/',
      'https://www.tiktok.com/@odissea.events'
    ]
  };
}

export interface BreadcrumbSchema {
  '@context': string;
  '@type': string;
  itemListElement: Array<{
    '@type': string;
    position: number;
    name: string;
    item?: string;
  }>;
}

export function generateBreadcrumbSchema(items: Array<{ name: string; url?: string }>): BreadcrumbSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      ...(item.url && { item: `https://odissea-events.ro${item.url}` })
    }))
  };
}

export interface FAQSchema {
  '@context': string;
  '@type': string;
  mainEntity: Array<{
    '@type': string;
    name: string;
    acceptedAnswer: {
      '@type': string;
      text: string;
    };
  }>;
}

export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>): FAQSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  };
}

export interface ReviewSchema {
  '@context': string;
  '@type': string;
  itemReviewed: {
    '@type': string;
    '@id'?: string;
    name: string;
  };
  reviewRating: {
    '@type': string;
    ratingValue: number;
    bestRating: number;
    worstRating: number;
  };
  author: {
    '@type': string;
    name: string;
  };
  reviewBody?: string;
  datePublished?: string;
}

export function generateReviewSchema(review: {
  name: string;
  rating: number;
  author: string;
  reviewBody?: string;
  datePublished?: string;
}): ReviewSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'LocalBusiness',
      name: 'Odissea Events Hall',
      '@id': 'https://odissea-events.ro/#organization'
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: review.rating,
      bestRating: 5,
      worstRating: 1
    },
    author: {
      '@type': 'Person',
      name: review.author
    },
    ...(review.reviewBody && { reviewBody: review.reviewBody }),
    ...(review.datePublished && { datePublished: review.datePublished })
  };
}

export interface OfferSchema {
  '@context': string;
  '@type': string;
  name?: string;
  description?: string;
  price?: string | number;
  priceCurrency?: string;
  availability?: string;
  url?: string;
  validFrom?: string;
  validThrough?: string;
  category?: string;
  seller?: {
    '@type': string;
    name: string;
    '@id': string;
  };
}

export function generateOfferSchema(offer: {
  name?: string;
  description?: string;
  price?: string | number;
  priceCurrency?: string;
  availability?: string;
  url?: string;
  validFrom?: string;
  validThrough?: string;
  category?: string;
}): OfferSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    ...(offer.name && { name: offer.name }),
    ...(offer.description && { description: offer.description }),
    ...(offer.price && { price: typeof offer.price === 'number' ? String(offer.price) : offer.price }),
    ...(offer.priceCurrency && { priceCurrency: offer.priceCurrency }),
    ...(offer.availability && { availability: offer.availability }),
    ...(offer.url && { url: offer.url }),
    ...(offer.validFrom && { validFrom: offer.validFrom }),
    ...(offer.validThrough && { validThrough: offer.validThrough }),
    ...(offer.category && { category: offer.category }),
    seller: {
      '@type': 'EventVenue',
      name: 'Odissea Events Hall',
      '@id': 'https://odissea-events.ro/#organization'
    }
  };
}

export interface ServiceSchema {
  '@context': string;
  '@type': string;
  name: string;
  description: string;
  provider: {
    '@type': string;
    name: string;
    '@id': string;
  };
  areaServed?: {
    '@type': string;
    name: string;
  };
  serviceType?: string;
}

export function generateServiceSchema(service: {
  name: string;
  description: string;
  areaServed?: string;
  serviceType?: string;
}): ServiceSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    description: service.description,
    provider: {
      '@type': 'EventVenue',
      name: 'Odissea Events Hall',
      '@id': 'https://odissea-events.ro/#organization'
    },
    ...(service.areaServed && {
      areaServed: {
        '@type': 'City',
        name: service.areaServed
      }
    }),
    ...(service.serviceType && { serviceType: service.serviceType })
  };
}

export interface EventSchema {
  '@context': string;
  '@type': string;
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  eventStatus?: string;
  eventAttendanceMode?: string;
  location: {
    '@type': string;
    name: string;
    '@id'?: string;
    address: {
      '@type': string;
      streetAddress: string;
      addressLocality: string;
      addressRegion?: string;
      postalCode: string;
      addressCountry: string;
    };
    geo?: {
      '@type': string;
      latitude: number;
      longitude: number;
    };
  };
  organizer?: {
    '@type': string;
    name: string;
    '@id': string;
    url?: string;
  };
  image?: string | string[];
  offers?: Array<{
    '@type': string;
    name?: string;
    price?: string | number;
    priceCurrency?: string;
    availability?: string;
    url?: string;
    validFrom?: string;
    seller?: {
      '@type': string;
      name: string;
      '@id': string;
    };
  }>;
}

export function generateEventSchema(event: {
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  eventStatus?: string;
  eventAttendanceMode?: string;
  image?: string[];
  offers?: Array<{
    name?: string;
    price?: string | number;
    priceCurrency?: string;
    availability?: string;
    url?: string;
  }>;
  // Legacy support for single price
  price?: string;
  priceCurrency?: string;
  availability?: string;
  offerUrl?: string;
}): EventSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.name,
    description: event.description,
    startDate: event.startDate,
    ...(event.endDate && { endDate: event.endDate }),
    ...(event.eventStatus && { eventStatus: event.eventStatus }),
    ...(event.eventAttendanceMode && { eventAttendanceMode: event.eventAttendanceMode }),
    location: {
      '@type': 'EventVenue',
      name: 'Odissea Events Hall',
      '@id': 'https://odissea-events.ro/#organization',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Strada L',
        addressLocality: 'Cristian',
        addressRegion: 'Sibiu',
        postalCode: '557085',
        addressCountry: 'RO'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 45.7889667,
        longitude: 24.0751205
      }
    },
    organizer: {
      '@type': 'EventVenue',
      name: 'Odissea Events Hall',
      '@id': 'https://odissea-events.ro/#organization',
      url: 'https://odissea-events.ro'
    },
    ...(event.image && { image: event.image }),
    ...((event.offers && event.offers.length > 0) || (event.price && event.priceCurrency)) && {
      offers: event.offers ? event.offers.map(offer => ({
        '@type': 'Offer',
        ...(offer.name && { name: offer.name }),
        ...(offer.price && { price: typeof offer.price === 'number' ? String(offer.price) : offer.price }),
        ...(offer.priceCurrency && { priceCurrency: offer.priceCurrency }),
        ...(offer.availability && { availability: offer.availability }),
        ...(offer.url && { url: offer.url }),
        validFrom: new Date().toISOString(),
        seller: {
          '@type': 'EventVenue',
          name: 'Odissea Events Hall',
          '@id': 'https://odissea-events.ro/#organization'
        }
      })) : [{
        '@type': 'Offer',
        price: typeof event.price === 'number' ? String(event.price) : event.price,
        priceCurrency: event.priceCurrency,
        ...(event.availability && { availability: event.availability }),
        ...(event.offerUrl && { url: event.offerUrl }),
        validFrom: new Date().toISOString(),
        seller: {
          '@type': 'EventVenue',
          name: 'Odissea Events Hall',
          '@id': 'https://odissea-events.ro/#organization'
        }
      }]
    }
  };
}

export interface SiteLinksSchema {
  '@context': string;
  '@type': string;
  name: string;
  url: string;
  sameAs?: string[];
  potentialAction?: {
    '@type': string;
    target: {
      '@type': string;
      urlTemplate: string;
    };
    'query-input': string;
  };
}

export function generateSiteLinksSchema(): SiteLinksSchema {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Odissea Events Hall',
    url: 'https://odissea-events.ro',
    sameAs: [
      'https://www.facebook.com/odisseaevents/',
      'https://www.instagram.com/odisseaeventshall/',
      'https://www.tiktok.com/@odissea.events'
    ],
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: 'https://odissea-events.ro/?s={search_term_string}'
      },
      'query-input': 'required name=search_term_string'
    }
  };
}

export interface ImageObjectSchema {
  '@context': string;
  '@type': string;
  contentUrl: string;
  url: string;
  caption?: string;
  width?: number;
  height?: number;
}

export function generateImageObjectSchema(image: {
  url: string;
  caption?: string;
  width?: number;
  height?: number;
}): ImageObjectSchema {
  const fullUrl = image.url.startsWith('http') ? image.url : `https://odissea-events.ro${image.url}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageObject',
    contentUrl: fullUrl,
    url: fullUrl,
    ...(image.caption && { caption: image.caption }),
    ...(image.width && { width: image.width }),
    ...(image.height && { height: image.height })
  };
}

export interface EventVenueSchema {
  '@context': string;
  '@type': string;
  name: string;
  alternateName?: string[];
  description?: string;
  image?: string | string[];
  '@id': string;
  url: string;
  telephone: string[];
  email: string;
  address: {
    '@type': string;
    streetAddress: string;
    addressLocality: string;
    addressRegion: string;
    postalCode: string;
    addressCountry: string;
  };
  geo: {
    '@type': string;
    latitude: number;
    longitude: number;
  };
  priceRange?: string;
  aggregateRating?: {
    '@type': string;
    ratingValue: number;
    reviewCount: number;
    bestRating: number;
    worstRating: number;
  };
  sameAs?: string[];
}

export function generateEventVenueSchema(options?: { includeAggregateRating?: boolean }): EventVenueSchema {
  const { includeAggregateRating = false } = options || {};
  
  return {
    '@context': 'https://schema.org',
    '@type': 'EventVenue',
    name: 'Odissea Events Hall',
    alternateName: [
      'Sala de nunta Sibiu',
      'Sali de nunti Sibiu',
      'Sali evenimente Sibiu',
      'Sali nunti Sibiu',
      'Sala nunti Sibiu',
      'Events Hall Sibiu',
      'Sala evenimente Sibiu',
      'Sala de evenimente Sibiu'
    ],
    description: 'Sala de nunta Sibiu premium, sali de nunti Sibiu, sali evenimente Sibiu. Events hall Sibiu cu capacitate 330 persoane, ring de dans 100mp, bucatarie in-house, gradina exterioara unica. Perfect pentru nunta Sibiu, botezuri, petreceri si evenimente in aer liber Sibiu.',
    image: [
      'https://odissea-events.ro/images/logos/logo-odissea-banner.webp',
      'https://odissea-events.ro/images/opengraph.webp'
    ],
    '@id': 'https://odissea-events.ro/#organization',
    url: 'https://odissea-events.ro',
    telephone: ['+40748810637', '+40722375321', '+40744210769'],
    email: 'info@odissea-events.ro',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Strada L',
      addressLocality: 'Cristian',
      addressRegion: 'Sibiu',
      postalCode: '557085',
      addressCountry: 'RO'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 45.7889667,
      longitude: 24.0751205
    },
    priceRange: '$$',
    ...(includeAggregateRating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: 4.7,
        reviewCount: 331,
        bestRating: 5,
        worstRating: 1
      }
    }),
    sameAs: [
      'https://www.facebook.com/odisseaevents/',
      'https://www.instagram.com/odisseaeventshall/',
      'https://www.tiktok.com/@odissea.events'
    ]
  };
}

