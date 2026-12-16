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

export const metadata: Metadata = {
  title: 'RMeyers Consulting | Custom Software & Automation',
  description:
    'Richard Meyers builds custom software, automation, and integrations that help small and growing teams simplify processes, organize data, and solve operational problems.',
  keywords: ['custom software', 'automation', 'web apps', 'system integration', 'consulting', 'workflow automation'],
  openGraph: {
    title: 'RMeyers Consulting | Custom Software & Automation',
    description:
      'Built for your team. Not for the general case.',
    type: 'website',
  },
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
        <noscript>
          <style>{`[style*="opacity:0"]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="font-sans bg-canvas text-ink antialiased">
        <MotionProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  )
}
