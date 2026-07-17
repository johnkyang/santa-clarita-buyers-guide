/**
 * Author / reviewer identities for E-E-A-T on YMYL (mortgage/financial) content.
 *
 * The site is operated by Kailei Media (an independent marketing/education firm,
 * NOT a brokerage). Mortgage-related content is reviewed by a licensed loan
 * consultant so buyers can see who stands behind the guidance and verify their
 * credentials. The reviewer's lender affiliation is disclosed for transparency.
 */

export interface Reviewer {
  slug: string
  name: string
  jobTitle: string
  company: string
  companyUrl?: string
  /** Nationwide Mortgage Licensing System ID (public, verifiable at nmlsconsumeraccess.org). */
  nmls?: string
  credentialLabel: string
  bio: string
  specialties: string[]
  /** TODO(DATA): add a real headshot to /public/images and set the path here. */
  headshot?: string
  profileUrl: string
}

export const johnYang: Reviewer = {
  slug: 'john-yang',
  name: 'John Yang',
  jobTitle: 'Loan Consultant',
  company: 'loanDepot',
  companyUrl: 'https://www.loandepot.com',
  nmls: '242839',
  credentialLabel: 'Licensed Loan Consultant · NMLS #242839',
  bio: 'John Yang is a licensed Loan Consultant (NMLS #242839) with loanDepot who has helped Santa Clarita families finance their homes for over 33 years. He specializes in first-time-buyer and down payment assistance programs, including CalHFA and GSFA ReCover CA.',
  specialties: [
    'First-time home buyers',
    'Down payment assistance (CalHFA, GSFA ReCover CA)',
    'Santa Clarita Valley financing',
  ],
  profileUrl: '/about',
}

/** The company that operates the site (used for About page + Organization schema). */
export const siteOperator = {
  name: 'Kailei Media',
  description:
    'Kailei Media is an independent marketing and education firm. The Santa Clarita Buyers Guide is a free buyer-education resource — it is not a licensed real estate brokerage.',
}
