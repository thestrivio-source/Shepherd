import { testimonials } from '../../data/testimonials'
import { SectionHeading } from '../ui/SectionHeading'
import { useInView } from '../../hooks/useInView'

export function Testimonials() {
  const { ref, isInView } = useInView()

  return (
    <section className="bg-slate-50 py-24 dark:bg-slate-900/50 sm:py-32">
      <div ref={ref} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="Trusted by pastors who care deeply"
          description="Churches from 200 to 2,000 members use Shepherd to strengthen relationships."
        />

        <div
          className={`mt-16 grid gap-8 md:grid-cols-3 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {testimonials.map((item, index) => (
            <blockquote
              key={item.id}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="mb-4 flex gap-0.5 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="flex-1 text-slate-700 leading-relaxed dark:text-slate-300">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
                <p className="font-semibold text-secondary dark:text-white">{item.author}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
                <p className="mt-1 text-sm font-medium text-primary">
                  {item.church} · {item.location}
                </p>
                <p className="text-xs text-slate-400">{item.members}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
