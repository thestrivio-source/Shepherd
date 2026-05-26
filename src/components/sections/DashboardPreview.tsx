import {
  engagementTrends,
  memberProfiles,
  priorityOutreach,
  getRiskBadgeClass,
  getRiskLabel,
} from '../../data/dashboard'
import { SectionHeading } from '../ui/SectionHeading'
import { Badge } from '../ui/Badge'
import { useInView } from '../../hooks/useInView'

function TrendChart() {
  const maxVal = Math.max(...engagementTrends.flatMap((t) => [t.healthy, t.atRisk]))

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-secondary dark:text-white">Engagement trends</h3>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-accent" />
            Healthy %
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-orange-500" />
            At risk %
          </span>
        </div>
      </div>
      <div className="mt-6 flex h-40 items-end justify-between gap-2">
        {engagementTrends.map((point) => (
          <div key={point.month} className="flex flex-1 flex-col items-center gap-1">
            <div className="flex w-full flex-1 items-end justify-center gap-0.5">
              <div
                className="w-3 rounded-t bg-accent transition-all duration-500"
                style={{ height: `${(point.healthy / maxVal) * 100}%` }}
              />
              <div
                className="w-3 rounded-t bg-orange-400 transition-all duration-500"
                style={{ height: `${(point.atRisk / maxVal) * 100}%` }}
              />
            </div>
            <span className="text-[10px] font-medium text-slate-500">{point.month}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function MemberCard({
  name,
  role,
  riskScore,
  level,
  lastSeen,
  attendanceTrend,
  givingTrend,
}: (typeof memberProfiles)[0]) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
      <div className="flex items-start justify-between">
        <div>
          <p className="font-semibold text-secondary dark:text-white">{name}</p>
          <p className="text-xs text-slate-500">{role}</p>
        </div>
        <Badge className={getRiskBadgeClass(level)}>{getRiskLabel(level)}</Badge>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <div className="flex-1">
          <p className="text-[10px] uppercase text-slate-500">Risk score</p>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
            <div
              className={`h-full rounded-full transition-all ${
                riskScore > 70 ? 'bg-red-500' : riskScore > 40 ? 'bg-amber-500' : 'bg-accent'
              }`}
              style={{ width: `${riskScore}%` }}
            />
          </div>
        </div>
        <span className="text-lg font-bold text-secondary dark:text-white">{riskScore}</span>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
        <div>
          <span className="text-slate-500">Attendance</span>
          <p className={`font-semibold ${attendanceTrend < 0 ? 'text-red-600' : 'text-accent'}`}>
            {attendanceTrend > 0 ? '+' : ''}
            {attendanceTrend}%
          </p>
        </div>
        <div>
          <span className="text-slate-500">Giving</span>
          <p className={`font-semibold ${givingTrend < 0 ? 'text-red-600' : 'text-accent'}`}>
            {givingTrend > 0 ? '+' : ''}
            {givingTrend}%
          </p>
        </div>
      </div>
      <p className="mt-2 text-[10px] text-slate-400">Last seen: {lastSeen}</p>
    </div>
  )
}

export function DashboardPreview() {
  const { ref, isInView } = useInView()

  return (
    <section id="dashboard" className="py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Dashboard preview"
          title="See your congregation at a glance"
          description="Risk scores, trends, and member profiles—all in one intelligent workspace."
        />

        <div
          className={`mt-16 space-y-6 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <TrendChart />
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-semibold text-secondary dark:text-white">Risk distribution</h3>
              <div className="mt-6 space-y-4">
                {[
                  { label: 'Healthy', pct: 65, color: 'bg-accent' },
                  { label: 'Watch', pct: 21, color: 'bg-amber-400' },
                  { label: 'At Risk', pct: 9, color: 'bg-orange-500' },
                  { label: 'Critical', pct: 5, color: 'bg-red-500' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-600 dark:text-slate-400">{item.label}</span>
                      <span className="font-semibold text-secondary dark:text-white">
                        {item.pct}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full ${item.color}`}
                        style={{ width: `${item.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-4 font-semibold text-secondary dark:text-white">
                Member profiles
              </h3>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-3">
                {memberProfiles.map((member) => (
                  <MemberCard key={member.id} {...member} />
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="mb-4 font-semibold text-secondary dark:text-white">
                Priority outreach queue
              </h3>
              <div className="space-y-3">
                {priorityOutreach.map((member) => (
                  <div
                    key={member.id}
                    className="flex items-center gap-4 rounded-xl border border-slate-100 p-4 dark:border-slate-800"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                      {member.avatar}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-secondary dark:text-white">
                          {member.name}
                        </p>
                        <Badge className="bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300">
                          {member.risk}
                        </Badge>
                      </div>
                      <p className="mt-0.5 truncate text-xs text-slate-500">{member.reason}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
