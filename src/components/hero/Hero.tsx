import { Button } from '../ui/Button'
import { HeroDashboard } from './HeroDashboard'

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-28">
      <div className="absolute inset-0 bg-mesh" />
      <div className="absolute inset-0 bg-linear-to-b from-white via-transparent to-white dark:from-secondary dark:to-secondary" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="animate-fade-up max-w-xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary dark:bg-primary/10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              AI-powered church engagement
            </p>

            <h1 className="text-4xl font-extrabold tracking-tight text-secondary sm:text-5xl lg:text-6xl dark:text-white">
              Know who needs care{' '}
              <span className="text-gradient">before they disappear</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Shepherd uses AI to identify disengaging church members, recommend next
              actions, and draft personalized outreach automatically.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" href="#cta">
                Book Demo
              </Button>
              <Button variant="outline" size="lg" href="#dashboard">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
                Watch Demo
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <span className="font-medium text-slate-400">Integrates with</span>
              {['Planning Center', 'Pushpay', 'Mailchimp'].map((name) => (
                <span
                  key={name}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <HeroDashboard />
          </div>
        </div>
      </div>
    </section>
  )
}
