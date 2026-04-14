/**
 * Sanity image URL builder.
 *
 * Uses PUBLIC_ environment variables — safe for client-side use.
 * Import this anywhere (components, pages, layouts).
 */
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import { createClient } from '@sanity/client';
import { env } from '$env/dynamic/public';

// Lightweight client configured with public env vars only
const publicClient = createClient({
	projectId: env.PUBLIC_SANITY_PROJECT_ID ?? '',
	dataset: env.PUBLIC_SANITY_DATASET ?? 'production',
	apiVersion: '2024-01-01',
	useCdn: true
});

const builder = imageUrlBuilder(publicClient);

/**
 * Returns a Sanity image CDN URL for a given image source.
 *
 * @param source  - Sanity image reference object or image asset
 * @param width   - Optional pixel width to resize to
 * @param height  - Optional pixel height to resize to
 *
 * @example
 * const url = sanityImage(post.featuredImage, 800, 450);
 * const srcset = `${sanityImage(img, 400)} 400w, ${sanityImage(img, 800)} 800w`;
 */
export function sanityImage(
	source: SanityImageSource,
	width?: number,
	height?: number
): string {
	let img = builder.image(source).auto('format').fit('crop');
	if (width) img = img.width(width);
	if (height) img = img.height(height);
	return img.url();
}

/** Returns an image URL with quality applied (default q=80). */
export function sanityImageQ(
	source: SanityImageSource,
	width?: number,
	height?: number,
	quality = 80
): string {
	let img = builder.image(source).auto('format').fit('crop').quality(quality);
	if (width) img = img.width(width);
	if (height) img = img.height(height);
	return img.url();
}
