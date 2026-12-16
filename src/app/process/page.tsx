import type { Metadata } from 'next'
import ProcessHero from '@/components/sections/process/ProcessHero'
import ProcessPipeline from '@/components/sections/process/ProcessPipeline'
import HomeCTA from '@/components/sections/home/HomeCTA'

export const metadata: Metadata = {
  title: 'Process | RMeyers Consulting',
  description: 'A clear 5-step process from discovery to ongoing support, with a written plan up front and working demos every week.',
  openGraph: { title: 'Process | RMeyers Consulting', description: 'A clear 5-step process from discovery to ongoing support, with a written plan up front and working demos every week.', url: '/process', images: ['/opengraph-image'] },
  alternates: { canonical: '/process' },
}

export default function ProcessPage() {
  return (
    <>
      <ProcessHero />
      <ProcessPipeline />
      <HomeCTA />
    </>
  )
}
