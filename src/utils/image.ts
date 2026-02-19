/**
 * Helper function to generate responsive image srcset
 * For event images that are displayed at different sizes on mobile/tablet/desktop
 */
export function generateEventImageSrcset(basePath: string): string {
  // Event images are displayed at:
  // Mobile: ~672px width (1x = 672px, 2x = 1344px)
  // Tablet: ~672px width (1x = 672px, 2x = 1344px)  
  // Desktop: ~672px width (1x = 672px, 2x = 1344px)
  // But we want to serve smaller images for mobile to reduce payload
  
  // Since we don't have multiple image sizes, we'll use the same image
  // but with proper width/height attributes to prevent layout shift
  // The browser will scale down automatically
  return `${basePath} 672w, ${basePath} 1344w`;
}

/**
 * Get optimal image dimensions for event cards
 */
export function getEventImageDimensions() {
  return {
    width: 672,
    height: 448, // 3:2 aspect ratio
    sizes: '(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw'
  };
}

/**
 * Get optimal image dimensions for hero images
 */
export function getHeroImageDimensions() {
  return {
    width: 1920,
    height: 1080, // 16:9 aspect ratio
    sizes: '100vw'
  };
}

/**
 * Get optimal image dimensions for icons
 */
export function getIconImageDimensions() {
  return {
    width: 70,
    height: 70,
    sizes: '70px'
  };
}

/**
 * Get optimal image dimensions for logo
 */
export function getLogoImageDimensions() {
  return {
    width: 200,
    height: 48,
    sizes: '(max-width: 768px) 200px, 242px'
  };
}
