import type { Metadata } from 'next'
import { pageMetadata } from '@/config/seo'

// page.tsx is a Client Component and cannot export metadata. This is the broad
// evergreen pillar for the whole buying process — kept distinct from the
// first-timer-specific /first-time-buyer-guide.
export const metadata: Metadata = pageMetadata({
  path: '/santa-clarita-home-buying-guide',
  title: { absolute: 'Santa Clarita Home Buying Guide (2026 Step-by-Step)' },
  description:
    'The complete guide to buying a home in Santa Clarita: budgeting, pre-approval, choosing a neighborhood, making offers, and closing — start to finish.',
  openGraph: {
    title: 'The Complete Santa Clarita Home Buying Guide',
    description:
      'Budget, pre-approval, neighborhoods, offers, and closing — the whole Santa Clarita buying process, step by step.',
  },
})

export default function HomeBuyingGuideLayout({ children }: { children: React.ReactNode }) {
  return children
}
