import { pricingTiers } from '../../data/pricing'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { useInView } from '../../hooks/useInView'

export function Pricing() {
  const { ref, isInView } = useInView()

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Pricing"
          title="Plans for every church size"
          description="Start with a 14-day free trial. No credit card required."
        />

        <div
          className={`mt-16 grid gap-8 lg:grid-cols-3 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {pricingTiers.map((tier, index) => (
            <div
              key={tier.id}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                tier.highlighted
                  ? 'border-primary bg-white shadow-xl shadow-primary/10 dark:bg-slate-900 scale-[1.02] z-10'
                  : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {tier.highlighted && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-xl font-semibold text-secondary dark:text-white">{tier.name}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{tier.description}</p>
              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold tracking-tight text-secondary dark:text-white">
                  ${tier.price}
                </span>
                <span className="text-slate-500">/month</span>
              </div>
              <ul className="mt-8 flex-1 space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-400">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-8 w-full"
                variant={tier.highlighted ? 'primary' : 'outline'}
                href="#cta"
              >
                {tier.cta}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
