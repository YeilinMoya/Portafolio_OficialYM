import { ImageResponse } from 'next/og'

export const alt = 'Yeilin Moya, desarrolladora full stack junior'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#0d1119',
          backgroundImage:
            'linear-gradient(#263145 1px, transparent 1px), linear-gradient(90deg, #263145 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          color: '#f3f0e7',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ width: 16, height: 16, backgroundColor: '#ffc25c' }} />
          <div style={{ fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', color: '#5be3b0' }}>
            Disponible para trabajar · Costa Rica
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1 }}>Yeilin Moya</div>
          <div style={{ marginTop: 20, fontSize: 40, color: '#ffc25c' }}>Desarrolladora Full Stack Junior</div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '4px solid #263145',
            paddingTop: 24,
            fontSize: 26,
            color: '#98a4b9',
          }}
        >
          <span>React · TypeScript · Node.js · SQL · Supabase · Git</span>
          <span style={{ color: '#5be3b0' }}>Portafolio</span>
        </div>
      </div>
    ),
    size,
  )
}
