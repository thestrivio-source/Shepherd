export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  church: string
  location: string
  members: string
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    quote:
      'We used to find out someone had left months after the fact. Shepherd flagged twelve families in the first month—we reached out, and nine are back in community.',
    author: 'Pastor Marcus Williams',
    role: 'Lead Pastor',
    church: 'Grace Community Church',
    location: 'Austin, TX',
    members: '620 members',
  },
  {
    id: '2',
    quote:
      'The AI outreach drafts save our care team hours every week. Messages feel personal, not robotic—and our response rates doubled.',
    author: 'Rev. Sarah Mitchell',
    role: 'Executive Pastor',
    church: 'New Hope Fellowship',
    location: 'Nashville, TN',
    members: '1,100 members',
  },
  {
    id: '3',
    quote:
      'Connecting Planning Center and Pushpay in one dashboard changed how we pastor. We finally see the full picture before someone slips away.',
    author: 'David Okonkwo',
    role: 'Care Pastor',
    church: 'Riverstone Church',
    location: 'Charlotte, NC',
    members: '340 members',
  },
]
