import { ImageResponse } from 'next/og'

// iPhone/iPad home-screen icon (iOS doesn't use SVG favicons). Generated as a PNG at build time.
export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#A8521A',
          color: '#FAFAF8',
          fontSize: 112,
          fontFamily: 'serif',
        }}
      >
        R
      </div>
    ),
    size
  )
}
