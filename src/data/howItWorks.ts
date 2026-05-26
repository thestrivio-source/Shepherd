export interface Step {
  number: number
  title: string
  description: string
  icon: 'connect' | 'aggregate' | 'predict' | 'recommend' | 'reconnect'
}

export const steps: Step[] = [
  {
    number: 1,
    title: 'Connect Planning Center',
    description:
      'Securely link your church management, giving, and communication tools in minutes.',
    icon: 'connect',
  },
  {
    number: 2,
    title: 'Aggregate church data',
    description:
      'Shepherd unifies attendance, giving, groups, and email engagement into one member view.',
    icon: 'aggregate',
  },
  {
    number: 3,
    title: 'AI predicts risk',
    description:
      'Machine learning models surface members trending toward disengagement before they leave.',
    icon: 'predict',
  },
  {
    number: 4,
    title: 'Generate recommendations',
    description:
      'Get personalized next steps—calls, visits, small group invites—tailored to each member.',
    icon: 'recommend',
  },
  {
    number: 5,
    title: 'Reconnect members',
    description:
      'Send AI-drafted outreach, track responses, and measure care team impact over time.',
    icon: 'reconnect',
  },
]
