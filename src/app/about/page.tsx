import type { Metadata } from 'next'
import AboutHero from '@/components/sections/about/AboutHero'
import ValuesSection from '@/components/sections/about/ValuesSection'
import HomeCTA from '@/components/sections/home/HomeCTA'

export const metadata: Metadata = {
  title: 'About | RMeyers Consulting',
  description: 'Richard Meyers: 20+ years in enterprise contact-center and AI voice platforms, now building custom software and automation for small and growing teams.',
  openGraph: { title: 'About | RMeyers Consulting', description: 'Richard Meyers: 20+ years in enterprise contact-center and AI voice platforms, now building custom software and automation for small and growing teams.', url: '/about', images: ['/opengraph-image'] },
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <ValuesSection />
      <HomeCTA />
    </>
  )
}
