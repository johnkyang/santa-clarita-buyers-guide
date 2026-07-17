import { Metadata } from 'next'
import { siteConfig } from './site'

// Derive the OG image MIME type from its file extension so the declared
// `type` can never drift from the actual asset (previous bug: .jpg declared as image/png).
const ogImageType = siteConfig.ogImage.endsWith('.png')
  ? 'image/png'
  : siteConfig.ogImage.endsWith('.webp')
    ? 'image/webp'
    : 'image/jpeg'

/**
 * Sitewide default metadata. Applied in app/layout.tsx and inherited by every route.
 *
 * IMPORTANT: this default intentionally does NOT set `alternates.canonical`.
 * A shared canonical here (previously `siteConfig.url`) made every page canonicalize
 * to the homepage, which drops all other pages from Google's index. Each page must
 * declare its own self-referencing canonical — use `pageMetadata({ path })` below,
 * or set `alternates: { canonical: '<route>' }` directly.
 */
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: 'Kailei Media',
  applicationName: siteConfig.name,
  referrer: 'origin-when-cross-origin',
  category: 'Real Estate',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        // TODO(DATA): /public/images/og-image.jpg does not exist yet — add a real
        // 1200x630 branded asset. Until then this URL 404s in social/OG previews.
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} - Your Guide to Santa Clarita Real Estate`,
        type: ogImageType,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: '@SantaClaritaRE',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  // Real token comes from the NEXT_PUBLIC_GSC_VERIFICATION env var (set in Vercel).
  // When unset, Next.js simply omits the tag instead of shipping a placeholder.
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION,
  },
}

/**
 * Build per-page metadata with a self-referencing canonical.
 *
 * `path` is the route (e.g. '/neighborhoods' or `/blog/${slug}`). Because
 * `metadataBase` is set, a relative canonical resolves to the absolute page URL.
 * Any field passed in (title, description, openGraph, etc.) is preserved; canonical
 * and openGraph.url default to `path` but can be overridden by the caller.
 */
export function pageMetadata(
  meta: Metadata & { path: string }
): Metadata {
  const { path, openGraph, alternates, ...rest } = meta
  return {
    ...rest,
    alternates: { canonical: path, ...(alternates ?? {}) },
    openGraph: { url: path, ...(openGraph ?? {}) },
  }
}
