export interface PricingTier {
  id: string
  name: string
  price: number
  description: string
  features: string[]
  highlighted?: boolean
  cta: string
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 79,
    description: 'For growing churches ready to spot disengagement early.',
    features: [
      'Up to 500 members',
      '2 data source integrations',
      'Risk scoring dashboard',
      'Weekly AI insights',
      'Email support',
    ],
    cta: 'Start Free Trial',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 149,
    description: 'Full intelligence for mid-size congregations with active care teams.',
    features: [
      'Up to 1,200 members',
      'Unlimited integrations',
      'AI outreach drafts',
      'Priority outreach lists',
      'Care team assignments',
      'Priority support',
    ],
    highlighted: true,
    cta: 'Start Free Trial',
  },
  {
    id: 'scale',
    name: 'Scale',
    price: 299,
    description: 'Enterprise-grade engagement intelligence for large churches.',
    features: [
      'Up to 2,000+ members',
      'Multi-campus support',
      'Custom risk models',
      'API access',
      'Dedicated success manager',
      'SSO & advanced security',
    ],
    cta: 'Contact Sales',
  },
]
