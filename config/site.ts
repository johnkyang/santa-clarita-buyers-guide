export const siteConfig = {
  name: 'Santa Clarita Buyers Guide',
  description:
    'Your comprehensive guide to buying homes in Santa Clarita, CA. Explore neighborhoods, find new construction, and learn about the local real estate market.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://santaclaritabuyersguide.com',
  ogImage: '/images/og-image.jpg',
  links: {
    github: 'https://github.com/johnkyang/santa-clarita-buyers-guide',
  },
  contact: {
    email: 'info@santaclaritabuyersguide.com',
    phone: '(661) 451-7200',
  },
}

export type SiteConfig = typeof siteConfig

/**
 * Single source of truth for the headline counts shown on the homepage
 * (hero + trust-signals). Centralized so the two stat blocks can never drift
 * (they previously disagreed: 4 vs 7 guides). Keep in sync with the content:
 * `neighborhoods` = data/neighborhoods (6 files); `guides` = data/guides (4).
 * Imported by Client Components, so this stays a plain literal (no data-array
 * imports, which would bloat the client bundle).
 */
export const siteStats = {
  neighborhoods: 6,
  guides: 4,
}
