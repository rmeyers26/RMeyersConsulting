'use client'

import { MotionConfig } from 'framer-motion'

/**
 * Makes every framer-motion animation respect the visitor's
 * "reduce motion" system setting. The CSS media query in globals.css only
 * covers CSS animations; framer-motion runs in JavaScript, so it needs this.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
