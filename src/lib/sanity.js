import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'hp00hf1e';
const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
const apiVersion = import.meta.env.VITE_SANITY_API_VERSION || '2026-01-01';

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false,
});

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(source) {
  if (!source) return null;
  return builder.image(source);
}

/**
 * Resolve a Sanity image object or fallback URL string to a usable image URL.
 */
export function resolveImageUrl(imageField, fallbackUrl = '', width) {
  if (imageField?.asset) {
    const img = urlFor(imageField);
    return width ? img.width(width).auto('format').url() : img.auto('format').url();
  }
  return fallbackUrl;
}
