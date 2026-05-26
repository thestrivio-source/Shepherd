export interface Feature {
  id: string
  title: string
  description: string
  icon: 'unified' | 'predict' | 'recommend' | 'outreach'
}

export const features: Feature[] = [
  {
    id: 'unified',
    title: 'Unified member intelligence',
    description: 'Combine Planning Center, Pushpay, and Mailchimp data.',
    icon: 'unified',
  },
  {
    id: 'predict',
    title: 'Predict disengagement',
    description: 'Identify members before they leave.',
    icon: 'predict',
  },
  {
    id: 'recommend',
    title: 'AI recommendations',
    description: 'Get suggested next actions automatically.',
    icon: 'recommend',
  },
  {
    id: 'outreach',
    title: 'AI outreach drafts',
    description: 'Generate personalized messages instantly.',
    icon: 'outreach',
  },
]
