import type { Metadata } from 'next'
import { pageMetadata } from '@/config/seo'
import { JsonLd } from '@/components/shared/json-ld'
import { Breadcrumbs } from '@/components/shared/breadcrumbs'
import { ReviewerByline } from '@/components/shared/reviewer-byline'
import { generatePersonSchema, generateBreadcrumbSchema } from '@/lib/schema'
import { johnYang, siteOperator } from '@/data/authors'

export const metadata: Metadata = pageMetadata({
  path: '/about',
  title: { absolute: 'About Us | Santa Clarita Buyers Guide' },
  description:
    'Who runs the Santa Clarita Buyers Guide, how we compile neighborhood and program information, and who reviews our mortgage content.',
  openGraph: {
    title: 'About the Santa Clarita Buyers Guide',
    description:
      'An independent buyer-education resource operated by Kailei Media, with mortgage content reviewed by a licensed loan consultant.',
  },
})

export default function AboutPage() {
  const personSchema = generatePersonSchema(johnYang)
  const breadcrumbSchema = generateBreadcrumbSchema({ items: [{ label: 'About', href: '/about' }] })

  return (
    <div className="bg-white">
      <JsonLd schema={personSchema} />
      <JsonLd schema={breadcrumbSchema} />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <Breadcrumbs items={[{ label: 'About', href: '/about' }]} />

        <h1 className="mt-6 font-display text-4xl lg:text-5xl font-bold tracking-tight text-gray-900">
          About the Santa Clarita Buyers Guide
        </h1>
        <p className="mt-5 text-lg leading-relaxed text-gray-700">
          The Santa Clarita Buyers Guide is a free, independent education resource for people buying
          a home in the Santa Clarita Valley. We publish neighborhood guides, down-payment-assistance
          explainers, and financial tools so buyers can make informed decisions — with no sales
          pressure and no cost.
        </p>

        <h2 className="mt-12 text-2xl font-bold text-gray-900">Who runs this site</h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          {siteOperator.description} We connect prospective buyers with affiliated professionals who
          can help, but the guides, tools, and data on this site are free to use on their own.
        </p>

        <h2 className="mt-12 text-2xl font-bold text-gray-900">How we compile our information</h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          Neighborhood pages present <strong>price ranges</strong> rather than point-in-time prices,
          because the market moves. We draw on publicly available sources — including program details
          published by CalHFA and HUD, school ratings from GreatSchools, and county property records
          — and we review content periodically. Program terms, income limits, and prices change
          frequently, so we encourage buyers to verify current figures with a licensed professional
          before making decisions.
          {/* TODO(DATA): confirm the exact data sources you want cited here. */}
        </p>

        <h2 className="mt-12 text-2xl font-bold text-gray-900">Who reviews our mortgage content</h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          Because home financing is a high-stakes topic, our mortgage and down-payment-assistance
          content is reviewed by a licensed loan consultant. {johnYang.bio} As a {johnYang.company}{' '}
          loan consultant, John may also be the professional a buyer is connected with — an
          affiliation we disclose in the interest of transparency.
        </p>
        <ReviewerByline className="mt-6" />

        <h2 className="mt-12 text-2xl font-bold text-gray-900">Important disclosure</h2>
        <p className="mt-4 text-sm leading-relaxed text-gray-500">
          Santa Clarita Buyers Guide is operated by Kailei Media, a marketing firm. We are NOT a
          licensed real estate agent or brokerage. We provide educational resources and connect
          prospective home buyers with affiliated real estate and mortgage professionals in Santa
          Clarita, California. By using this website, you acknowledge that any information you submit
          may be shared with affiliated professionals who can provide assistance. This content is
          educational and is not financial, legal, or real estate advice.
        </p>
      </div>
    </div>
  )
}
