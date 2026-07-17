import type { Metadata } from 'next'
import { pageMetadata } from '@/config/seo'

// page.tsx is a Client Component and cannot export metadata, so the canonical
// + unique title/description for /contact live here.
export const metadata: Metadata = pageMetadata({
  path: '/contact',
  title: { absolute: 'Contact | Santa Clarita Buyers Guide' },
  description:
    'Get free, no-pressure help buying a home in Santa Clarita. Ask about neighborhoods, down payment assistance, new construction, and getting pre-approved.',
  openGraph: {
    title: 'Contact the Santa Clarita Buyers Guide',
    description:
      'Free, no-pressure help buying a home in Santa Clarita — neighborhoods, down payment assistance, and pre-approval.',
  },
})

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
