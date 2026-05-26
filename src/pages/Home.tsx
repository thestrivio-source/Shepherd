import { Hero } from '../components/hero/Hero'
import { HowItWorks } from '../components/sections/HowItWorks'
import { Features } from '../components/sections/Features'
import { DashboardPreview } from '../components/sections/DashboardPreview'
import { Testimonials } from '../components/sections/Testimonials'
import { Pricing } from '../components/sections/Pricing'
import { FinalCTA } from '../components/sections/FinalCTA'

export function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Features />
      <DashboardPreview />
      <Testimonials />
      <Pricing />
      <FinalCTA />
    </>
  )
}
