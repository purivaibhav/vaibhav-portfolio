import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Vaibhav Puri — Full Stack Web Developer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px',
          background:
            'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)',
          color: 'white',
          fontFamily: 'Inter, system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: 24,
            color: '#94a3b8',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontWeight: 700,
            }}
          >
            VP
          </div>
          Vaibhav Puri
        </div>
        <div
          style={{
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            backgroundImage: 'linear-gradient(135deg, #ffffff 0%, #93c5fd 100%)',
            backgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Full Stack Web{'\n'}Developer
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 30,
            color: '#cbd5e1',
            maxWidth: 900,
          }}
        >
          Building fast, modern & high-converting websites with React, Next.js, and Node.js.
        </div>
        <div
          style={{
            marginTop: 40,
            display: 'flex',
            gap: 16,
            fontSize: 22,
            color: '#60a5fa',
          }}
        >
          <span>React</span>
          <span style={{ color: '#475569' }}>•</span>
          <span>Next.js</span>
          <span style={{ color: '#475569' }}>•</span>
          <span>Node.js</span>
          <span style={{ color: '#475569' }}>•</span>
          <span>MongoDB</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
