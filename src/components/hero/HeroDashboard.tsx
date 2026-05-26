import { memberStats, priorityOutreach } from '../../data/dashboard'

export function HeroDashboard() {
  const featured = priorityOutreach[0]

  return (
    <div className="animate-float relative w-full max-w-lg">
      <div className="absolute -inset-4 rounded-3xl bg-linear-to-br from-primary/20 via-transparent to-accent/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xl shadow-slate-200/50 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40">
        <div className="flex items-center gap-2 border-b border-slate-100 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/80">
          <div className="flex gap-1.5">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <span className="ml-2 text-xs font-medium text-slate-500">Shepherd Dashboard</span>
        </div>

        <div className="p-5">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {memberStats.map((stat) => (
              <div
                key={stat.label}
                className={`rounded-xl border border-slate-100 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/50 ${
                  stat.label === 'Total Members' ? 'col-span-2 sm:col-span-1' : ''
                }`}
              >
                <p className="text-[10px] font-medium uppercase tracking-wide text-slate-500">
                  {stat.label}
                </p>
                <div className="mt-1 flex items-center gap-2">
                  {stat.label !== 'Total Members' && (
                    <span className={`h-2 w-2 rounded-full ${stat.color}`} />
                  )}
                  <p className="text-xl font-bold text-secondary dark:text-white">{stat.count}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Priority outreach
            </p>
            <div className="mt-3 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                {featured.avatar}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-secondary dark:text-white">{featured.name}</p>
                  <span className="shrink-0 rounded-full bg-red-100 px-2 py-0.5 text-xs font-bold text-red-700 dark:bg-red-900/40 dark:text-red-300">
                    Risk: {featured.risk}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500">
                  <span className="font-medium text-slate-600 dark:text-slate-400">Reason:</span>{' '}
                  {featured.reason}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  <span className="font-medium text-slate-600 dark:text-slate-400">Action:</span>{' '}
                  {featured.action}
                </p>
                <button
                  type="button"
                  className="mt-3 w-full rounded-lg bg-primary px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
                >
                  Generate message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
