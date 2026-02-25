import { createClient } from 'next-sanity';
import { createImageUrlBuilder } from '@sanity/image-url';

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET!;
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-05-01';

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: process.env.NODE_ENV === 'production',
});

export const sanityWriteClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2024-01-01",
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

// Create image URL builder using the named export
export const imageBuilder = createImageUrlBuilder(sanityClient);

// Helper function to generate image URLs
export function urlForImage(source: any) {
  // Ensure that source image contains a valid reference
  if (!source || !source.asset) {
    return undefined;
  }
  
  return imageBuilder.image(source).auto('format').fit('max');
}

// For Sanity image assets that might be passed as asset references
export function urlForImageAsset(source: any) {
  if (!source) {
    return undefined;
  }
  
  return imageBuilder.image(source).auto('format').fit('max');
}