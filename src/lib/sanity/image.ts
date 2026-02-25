import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityClient } from './client';

// Initialize the image URL builder with your Sanity client
const builder = createImageUrlBuilder(sanityClient);

/**
 * Generate a URL for a Sanity image source
 * @param source - Sanity image source
 * @returns ImageUrlBuilder instance
 */
export function urlForImage(source: any) {
  if (!source) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('No image source provided to urlForImage');
    }
    return builder.image({});
  }
  
  return builder.image(source);
}

/**
 * Get image URL with specified width
 */
export function getImageUrl(source: any, width?: number): string | undefined {
  if (!source) return undefined;
  
  try {
    let imageBuilder = urlForImage(source);
    imageBuilder = imageBuilder.auto('format').fit('max');
    
    if (width) {
      imageBuilder = imageBuilder.width(width);
    }
    
    return imageBuilder.url() || undefined;
  } catch (error) {
    return undefined;
  }
}