'use client'

import { motion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'

export default function AboutHero() {
  return (
    <section className="relative pt-32 pb-16 bg-canvas overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <SectionLabel>About</SectionLabel>
          {/* Lead with the person: for a solo practice, who you'll work with is the main buying question. */}
          <h1 className="text-xl md:text-2xl font-bold text-ink font-sans mb-6">
            I&apos;m Richard Meyers. I build software that fits how your team works.
          </h1>
          <p className="text-ink-2 text-lg leading-relaxed mb-4">
            I spent more than 20 years in enterprise contact-center and AI voice platforms, including Five9 and SPOK. That work taught me to build systems that connect cleanly to everything around them, hold up under real use, and make sense to the people who run them every day.
          </p>
          <p className="text-ink-2 text-lg leading-relaxed mb-4">
            Today I bring that to small and growing teams: custom web apps, internal tools, integrations, and automations that replace the spreadsheets, copy-paste, and manual steps eating your week.
          </p>
          <p className="text-ink-2 text-lg leading-relaxed">
            You work directly with me, from the first conversation through launch and support. No account managers, no hand-offs. The goal is a working system in weeks, not a six-month enterprise engagement.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
