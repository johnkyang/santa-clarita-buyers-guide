import type { Metadata } from 'next'
import { pageMetadata } from '@/config/seo'

// page.tsx (the neighborhoods hub) is a Client Component and cannot export
// metadata, so the canonical + unique title/description live here. This layout
// wraps the hub only; the [slug] child routes set their own metadata.
export const metadata: Metadata = pageMetadata({
  path: '/neighborhoods',
  title: { absolute: 'Santa Clarita Neighborhoods Guide | 6 Communities' },
  description:
    'Compare Valencia, Newhall, Saugus, Canyon Country, Stevenson Ranch, and Castaic — schools, home prices, and lifestyle — to find your Santa Clarita fit.',
  openGraph: {
    title: 'Santa Clarita Neighborhoods Guide',
    description:
      'Compare Santa Clarita’s six communities by schools, home prices, and lifestyle to find where you belong.',
  },
})

export default function NeighborhoodsLayout({ children }: { children: React.ReactNode }) {
  return children
}
