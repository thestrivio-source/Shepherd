export type RiskLevel = 'healthy' | 'watch' | 'at-risk' | 'critical'

export interface MemberStat {
  label: string
  count: number
  level: RiskLevel
  color: string
}

export interface PriorityMember {
  id: string
  name: string
  risk: number
  reason: string
  action: string
  avatar: string
}

export interface EngagementTrend {
  month: string
  healthy: number
  atRisk: number
}

export interface MemberProfile {
  id: string
  name: string
  role: string
  riskScore: number
  level: RiskLevel
  lastSeen: string
  attendanceTrend: number
  givingTrend: number
}

export const memberStats: MemberStat[] = [
  { label: 'Total Members', count: 843, level: 'healthy', color: 'bg-slate-500' },
  { label: 'Healthy', count: 550, level: 'healthy', color: 'bg-accent' },
  { label: 'Watch', count: 180, level: 'watch', color: 'bg-amber-400' },
  { label: 'At Risk', count: 75, level: 'at-risk', color: 'bg-orange-500' },
  { label: 'Critical', count: 38, level: 'critical', color: 'bg-red-500' },
]

export const priorityOutreach: PriorityMember[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    risk: 76,
    reason: 'Attendance dropped 60%',
    action: 'Personal check-in',
    avatar: 'SJ',
  },
  {
    id: '2',
    name: 'Michael Chen',
    risk: 68,
    reason: 'No giving in 90 days',
    action: 'Pastoral coffee invite',
    avatar: 'MC',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    risk: 62,
    reason: 'Missed 4 consecutive Sundays',
    action: 'Small group connection',
    avatar: 'ER',
  },
]

export const engagementTrends: EngagementTrend[] = [
  { month: 'Jan', healthy: 72, atRisk: 12 },
  { month: 'Feb', healthy: 71, atRisk: 13 },
  { month: 'Mar', healthy: 70, atRisk: 14 },
  { month: 'Apr', healthy: 68, atRisk: 16 },
  { month: 'May', healthy: 65, atRisk: 18 },
  { month: 'Jun', healthy: 65, atRisk: 19 },
]

export const memberProfiles: MemberProfile[] = [
  {
    id: '1',
    name: 'David Thompson',
    role: 'Volunteer · Worship',
    riskScore: 42,
    level: 'watch',
    lastSeen: '2 weeks ago',
    attendanceTrend: -15,
    givingTrend: 5,
  },
  {
    id: '2',
    name: 'Lisa Park',
    role: 'Member · Young Adults',
    riskScore: 81,
    level: 'critical',
    lastSeen: '5 weeks ago',
    attendanceTrend: -72,
    givingTrend: -40,
  },
  {
    id: '3',
    name: 'James Wilson',
    role: 'Leader · Men\'s Ministry',
    riskScore: 28,
    level: 'healthy',
    lastSeen: '3 days ago',
    attendanceTrend: 8,
    givingTrend: 12,
  },
]

export function getRiskLabel(level: RiskLevel): string {
  const labels: Record<RiskLevel, string> = {
    healthy: 'Healthy',
    watch: 'Watch',
    'at-risk': 'At Risk',
    critical: 'Critical',
  }
  return labels[level]
}

export function getRiskBadgeClass(level: RiskLevel): string {
  const classes: Record<RiskLevel, string> = {
    healthy: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300',
    watch: 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
    'at-risk': 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300',
  }
  return classes[level]
}
