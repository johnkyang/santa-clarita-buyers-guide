export interface NavItem {
  name: string
  href: string
  description?: string
}

export interface NavSection {
  name: string
  href: string
  children?: NavItem[]
}

export const mainNavigation: NavSection[] = [
  {
    name: 'Home',
    href: '/',
  },
  {
    name: 'Neighborhoods',
    href: '/neighborhoods',
    children: [
      {
        name: '🏡 Pelona Hills — New Homes',
        href: '/pelona-hills',
        description: 'New construction in Sand Canyon · No Mello-Roos · Grand Opening Mar 28',
      },
      {
        name: 'Valencia',
        href: '/neighborhoods/valencia',
        description: 'Master-planned community with modern amenities',
      },
      {
        name: 'Newhall',
        href: '/neighborhoods/newhall',
        description: 'Historic charm meets modern living',
      },
      {
        name: 'Saugus',
        href: '/neighborhoods/saugus',
        description: 'Family-friendly living with excellent value',
      },
      {
        name: 'Canyon Country',
        href: '/neighborhoods/canyon-country',
        description: 'Spacious living with a rural feel',
      },
      {
        name: 'Stevenson Ranch',
        href: '/neighborhoods/stevenson-ranch',
        description: 'Upscale living in gated communities',
      },
      {
        name: 'Castaic',
        href: '/neighborhoods/castaic',
        description: 'Lakeside living with natural beauty',
      },
    ],
  },
  {
    name: 'Buyer Guides',
    href: '/guides',
    children: [
      {
        name: 'First-Time Buyer Guide 2026',
        href: '/first-time-buyer-guide',
        description: 'Step-by-step pillar guide: pre-approval to closing day',
      },
      {
        name: 'First-Time Home Buyer',
        href: '/first-time-buyer-guide',
        description: 'Complete guide with affordability calculator & assistance programs',
      },
      {
        name: 'Down Payment Assistance',
        href: '/down-payment-assistance',
        description: 'CalHFA, GSFA programs and funding options',
      },
      {
        name: 'Resale Homes',
        href: '/guides/resale',
        description: 'Navigate the existing home market',
      },
      {
        name: 'New Construction',
        href: '/guides/new-construction',
        description: 'Everything about buying brand-new homes',
      },
      {
        name: 'Senior 55+ Communities',
        href: '/guides/55-plus-communities',
        description: 'Active adult and retirement living',
      },
      {
        name: 'Reverse for Purchase',
        href: '/guides/reverse-mortgage',
        description: 'Financial options for seniors 62+',
      },
    ],
  },
  {
    name: 'Blog',
    href: '/blog',
    children: [
      {
        name: '📊 Market Intelligence Hub',
        href: '/santa-clarita-real-estate-market',
        description: 'Live price data, inventory tracker & monthly Market Pulse reports',
      },
      {
        name: 'Market Updates',
        href: '/blog/category/market-updates',
        description: 'Latest Santa Clarita housing market trends and analysis',
      },
      {
        name: 'Neighborhood Spotlights',
        href: '/blog/category/neighborhood-spotlights',
        description: 'Deep dives into Santa Clarita communities',
      },
      {
        name: 'Buying Tips',
        href: '/blog/category/buying-tips',
        description: 'Expert advice for home buyers',
      },
      {
        name: 'Down Payment Assistance',
        href: '/blog/category/down-payment-assistance',
        description: 'CalHFA and assistance program updates',
      },
    ],
  },
  {
    name: 'Resources',
    href: '/resources',
    children: [
      {
        name: 'Neighborhood Quiz',
        href: '/neighborhood-quiz',
        description: 'Find your perfect Santa Clarita neighborhood in 2 minutes',
      },
      {
        name: 'DPA Eligibility Checker',
        href: '/dpa-checker',
        description: 'See if you qualify for down payment assistance',
      },
      {
        name: 'Free Checklists',
        href: '/resources',
        description: 'Step-by-step home buying checklists',
      },
      {
        name: 'Buyer Guides (PDF)',
        href: '/resources',
        description: 'Comprehensive downloadable guides',
      },
      {
        name: 'Worksheets & Calculators',
        href: '/resources',
        description: 'Budget and planning tools',
      },
      {
        name: 'Market Reports',
        href: '/resources',
        description: 'Monthly market data and trends',
      },
    ],
  },
  {
    name: 'Buying Power',
    href: '/buying-power',
  },
]

export const footerNavigation = {
  neighborhoods: [
    { name: '🏡 Pelona Hills — New Homes', href: '/pelona-hills' },
    { name: 'Valencia', href: '/neighborhoods/valencia' },
    { name: 'Newhall', href: '/neighborhoods/newhall' },
    { name: 'Saugus', href: '/neighborhoods/saugus' },
    { name: 'Canyon Country', href: '/neighborhoods/canyon-country' },
    { name: 'Stevenson Ranch', href: '/neighborhoods/stevenson-ranch' },
    { name: 'Castaic', href: '/neighborhoods/castaic' },
  ],
  guides: [
    { name: 'First-Time Buyer Guide 2026', href: '/first-time-buyer-guide' },
    { name: 'Down Payment Assistance', href: '/down-payment-assistance' },
    { name: 'Resale Home Guide', href: '/guides/resale' },
    { name: 'New Construction Guide', href: '/guides/new-construction' },
    { name: 'Senior 55+ Communities', href: '/guides/55-plus-communities' },
    { name: 'Reverse for Purchase', href: '/guides/reverse-mortgage' },
  ],
  resources: [
    { name: 'Market Intelligence Hub', href: '/santa-clarita-real-estate-market' },
    { name: 'Neighborhood Quiz', href: '/neighborhood-quiz' },
    { name: 'DPA Eligibility Checker', href: '/dpa-checker' },
    { name: 'Buying Power Calculator', href: '/buying-power' },
    { name: 'Mortgage Qualifier', href: '/mortgage-qualifier' },
    { name: 'Blog', href: '/blog' },
    { name: 'Free Resources & Downloads', href: '/resources' },
    { name: 'Market Reports', href: '/blog/category/market-updates' },
  ],
  company: [
    // NOTE: '/about' intentionally omitted until the About page ships (P2 E-E-A-T).
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
  ],
}
