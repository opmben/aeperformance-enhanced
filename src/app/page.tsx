import Hero from '@/components/sections/Hero'
import TrustBadges from '@/components/sections/TrustBadges'
import BentoFeatures from '@/components/sections/BentoFeatures'
import ServicesGrid from '@/components/sections/ServicesGrid'
import Testimonials from '@/components/sections/Testimonials'
import CTABanner from '@/components/sections/CTABanner'
import Newsletter from '@/components/sections/Newsletter'

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <BentoFeatures />
      <ServicesGrid />
      <Testimonials />
      <CTABanner />
      <Newsletter />
    </>
  )
}
