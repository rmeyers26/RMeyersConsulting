import type { Metadata, Viewport } from 'next'
import { Instrument_Serif } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MotionProvider from '@/components/layout/MotionProvider'

const instrumentSerif = Instrument_Serif({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#FAFAF8',
}

// Structured data: tells search engines this is a professional service run by a named person.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'RMeyers Consulting',
  url: 'https://rmeyersconsulting.com',
  description:
    'Custom software, automation, and integrations for small and growing teams.',
  founder: {
    '@type': 'Person',
    name: 'Richard Meyers',
    jobTitle: 'Independent Technology Consultant',
    knowsAbout: ['Custom software', 'Workflow automation', 'System integrations', 'Contact center platforms', 'AI voice platforms'],
  },
}

export const metadata: Metadata = {
  // Lets Next.js turn relative image paths into full URLs for link previews
  metadataBase: new URL('https://rmeyersconsulting.com'),
  title: 'RMeyers Consulting | Custom Software, Automation & Integrations by Richard Meyers',
  description:
    'Richard Meyers builds custom software, automation, and integrations that help small and growing teams simplify processes, organize data, and solve operational problems.',
  keywords: ['custom software', 'automation', 'web apps', 'system integration', 'consulting', 'workflow automation'],
  openGraph: {
    title: 'RMeyers Consulting | Custom Software & Automation',
    description:
      'Software that fits how you work. Custom web apps, automation, and integrations by Richard Meyers.',
    type: 'website',
    url: '/',
    siteName: 'RMeyers Consulting',
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: '/' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={instrumentSerif.variable}>
      <head>
        {/* Scroll animations start content at opacity 0 and reveal it with JavaScript.
            If JavaScript is off or fails, this makes sure nothing stays invisible. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans bg-canvas text-ink antialiased">
        {/* Skip link: hidden until focused, lets keyboard users jump past the menu */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-ink focus:text-canvas focus:text-sm"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Navbar />
          <main id="main" tabIndex={-1} className="focus:outline-none">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  )
}
