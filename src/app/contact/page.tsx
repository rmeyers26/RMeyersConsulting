import type { Metadata } from 'next'
import Link from 'next/link'
import SectionLabel from '@/components/ui/SectionLabel'
import ContactForm from '@/components/sections/contact/ContactForm'
import { site } from '@/data/site'

export const metadata: Metadata = {
  title: 'Contact | RMeyers Consulting',
  description: `Tell Richard Meyers about your project. He replies personally ${site.responseTime}.`,
  openGraph: { title: 'Contact | RMeyers Consulting', description: `Tell Richard Meyers about your project. He replies personally ${site.responseTime}.`, url: '/contact', images: ['/opengraph-image'] },
  alternates: { canonical: '/contact' },
}

// What happens after someone hits Send. Answering this lowers the risk of reaching out.
const nextSteps = [
  { title: 'I read your note myself', text: `No sales team or auto-responder. You'll hear back from me ${site.responseTime}.` },
  { title: 'We talk it through', text: 'A short call to understand the problem, your tools, and what success looks like. No pitch.' },
  { title: 'You get a clear plan', text: 'A written summary of what I would build, how, and the rough timeline, so you can decide.' },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-10 bg-canvas overflow-hidden">
        <div className="section-container">
          <SectionLabel>Contact</SectionLabel>
          <h1 className="text-xl md:text-2xl font-bold text-ink font-sans mb-5">
            Start a Conversation
          </h1>
          <p className="text-ink-2 text-lg max-w-xl">
            Tell me what you&apos;re building, what&apos;s broken, or what you wish existed. I&apos;ll respond with honest thoughts. No pitch, no pressure.
          </p>
        </div>
      </section>

      {/* Two columns on desktop: reassurance on the left, form on the right. Stacks on mobile. */}
      <section className="pb-24 md:pb-32 bg-canvas">
        <div className="section-container grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16 items-start">
          <aside aria-labelledby="next-steps-heading">
            <h2 id="next-steps-heading" className="text-lg font-semibold text-ink font-sans mb-6">
              What happens next
            </h2>
            <ol className="space-y-6">
              {nextSteps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border bg-surface text-sm font-semibold text-amber-dim"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-medium text-ink">{step.title}</p>
                    <p className="text-ink-2 text-sm leading-relaxed mt-1">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-8 pt-6 border-t border-border text-sm text-ink-2 space-y-2">
              <p>
                You&apos;ll be talking with{' '}
                <Link href="/about" className="text-ink font-medium underline decoration-amber/60 underline-offset-4 hover:decoration-amber">
                  {site.ownerName}
                </Link>{' '}
                directly.
              </p>
              {/* Only shows once an email is set in src/data/site.ts */}
              {site.contactEmail ? (
                <p>
                  Prefer email?{' '}
                  <a href={`mailto:${site.contactEmail}`} className="text-ink font-medium underline decoration-amber/60 underline-offset-4 hover:decoration-amber">
                    {site.contactEmail}
                  </a>
                </p>
              ) : null}
            </div>
          </aside>

          <ContactForm />
        </div>
      </section>
    </>
  )
}
