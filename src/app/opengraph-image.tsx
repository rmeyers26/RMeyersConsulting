import { ImageResponse } from 'next/og'

/**
 * Link-preview image (shown when the site is shared on LinkedIn, Slack, iMessage, etc.).
 * Next.js generates a PNG from this at build time, so there's no image file to maintain.
 * Every page uses it unless a page adds its own opengraph-image file.
 */
export const alt = 'RMeyers Consulting: software that fits how you work'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#FAFAF8',
          color: '#1C1917',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, fontSize: 36 }}>
          <span style={{ fontWeight: 700 }}>RMeyers</span>
          <span style={{ color: '#57534E' }}>Consulting</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: -2 }}>Software that fits how you work.</div>
          <div style={{ fontSize: 32, color: '#57534E' }}>
            Custom software, automation & integrations by Richard Meyers
          </div>
        </div>
        <div style={{ display: 'flex', height: 8, width: 160, background: '#A8521A', borderRadius: 4 }} />
      </div>
    ),
    size
  )
}
