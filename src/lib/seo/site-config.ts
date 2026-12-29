/**
 * Fixed production URL used by the SEO helpers, independent of deployment settings.
 *
 * @example
 * ```ts
 * import { SEO_SITE_URL } from '@/lib/seo/site-config';
 * const homepage = { canonical: SEO_SITE_URL };
 * ```
 */
export const SEO_SITE_URL = 'https://sproutern.dpdns.org';

/**
 * @example
 * ```ts
 * import { SEO_SITE_NAME } from '@/lib/seo/site-config';
 * const publisher = { name: SEO_SITE_NAME };
 * ```
 */
export const SEO_SITE_NAME = 'Sproutern';

/**
 * @example
 * ```ts
 * import { SEO_LOGO_URL } from '@/lib/seo/site-config';
 * const organization = { logo: SEO_LOGO_URL };
 * ```
 */
export const SEO_LOGO_URL = `${SEO_SITE_URL}/logo.jpg`;

/**
 * @example
 * ```ts
 * import { SEO_DEFAULT_OG_IMAGE } from '@/lib/seo/site-config';
 * const openGraph = { images: [SEO_DEFAULT_OG_IMAGE] };
 * ```
 */
export const SEO_DEFAULT_OG_IMAGE = `${SEO_SITE_URL}/opengraph.jpg`;

/**
 * @example
 * ```ts
 * import { SEO_DEFAULT_TWITTER_IMAGE } from '@/lib/seo/site-config';
 * const twitter = { images: [SEO_DEFAULT_TWITTER_IMAGE] };
 * ```
 */
export const SEO_DEFAULT_TWITTER_IMAGE = `${SEO_SITE_URL}/twitter.jpg`;

/**
 * Resolve a path against SEO_SITE_URL and preserve absolute HTTP(S) URLs.
 *
 * @example
 * ```ts
 * import { toAbsoluteUrl } from '@/lib/seo/site-config';
 * toAbsoluteUrl('tools'); // 'https://sproutern.dpdns.org/tools'
 * toAbsoluteUrl('https://example.com/a'); // 'https://example.com/a'
 * toAbsoluteUrl(); // undefined
 * ```
 */
export function toAbsoluteUrl(pathOrUrl?: string): string | undefined {
  if (!pathOrUrl) {
    return undefined;
  }

  if (/^https?:\/\//i.test(pathOrUrl)) {
    return pathOrUrl;
  }

  const normalizedPath = pathOrUrl.startsWith('/')
    ? pathOrUrl
    : `/${pathOrUrl}`;

  return `${SEO_SITE_URL}${normalizedPath}`;
}
