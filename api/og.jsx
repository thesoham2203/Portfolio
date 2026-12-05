import { ImageResponse } from '@vercel/og'
import {
  DEFAULT_DREAM,
  DEFAULT_NAME,
  computeTraits,
  decodePosterCode,
  extractSafeInitials,
  isLatinRenderable
} from './_sanitize.js'

export const config = {
  runtime: 'edge'
}

const gloockFont = fetch(new URL('./fonts/gloock-400.woff', import.meta.url)).then((res) =>
  res.arrayBuffer()
)
const hankenRegular = fetch(new URL('./fonts/hanken-400.woff', import.meta.url)).then((res) =>
  res.arrayBuffer()
)
const hankenSemiBold = fetch(new URL('./fonts/hanken-600.woff', import.meta.url)).then((res) =>
  res.arrayBuffer()
)

export default async function handler(request) {
  try {
    const url = new URL(request.url)
    const rawCode = url.searchParams.get('code') || ''
    const decoded = decodePosterCode(rawCode)

    const rawName = decoded ? decoded.name : DEFAULT_NAME
    const rawDream = decoded ? decoded.dream : DEFAULT_DREAM
    const traits = computeTraits(rawName, rawDream)

    const displayName = isLatinRenderable(rawName) ? rawName : extractSafeInitials(rawName)
    const displayDream = isLatinRenderable(rawDream)
      ? `For: ${rawDream}`
      : 'For: Building something worth trusting'
    const initialsBadge = extractSafeInitials(rawName)

    const [gloockData, hanken400Data, hanken600Data] = await Promise.all([
      gloockFont,
      hankenRegular,
      hankenSemiBold
    ])

    return new ImageResponse(
      (
        <div
          style={{
            width: '1200px',
            height: '630px',
            display: 'flex',
            backgroundColor: '#0C1A2B',
            padding: '34px',
            fontFamily: 'Hanken Grotesk'
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              flexDirection: 'row',
              backgroundColor: '#CFE6E1',
              border: '4px solid #0C1A2B',
              padding: '38px 46px',
              justifyContent: 'space-between',
              alignItems: 'stretch'
            }}
          >
            {/* Left Portrait Silhouette Frame */}
            <div
              style={{
                width: '340px',
                height: '100%',
                backgroundColor: '#0C1A2B',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: '28px',
                border: '3px solid #0C1A2B'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ color: '#FFC24B', fontSize: '20px', fontWeight: 600 }}>
                  WANTED
                </span>
                <div
                  style={{
                    width: '14px',
                    height: '14px',
                    borderRadius: '999px',
                    backgroundColor: '#FFC24B'
                  }}
                />
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexGrow: 1
                }}
              >
                <span
                  style={{
                    fontFamily: 'Gloock',
                    fontSize: '112px',
                    color: '#CFE6E1'
                  }}
                >
                  {initialsBadge}
                </span>
              </div>

              <span style={{ color: '#B6CBC6', fontSize: '18px' }}>
                {traits.title}
              </span>
            </div>

            {/* Right Details */}
            <div
              style={{
                width: '670px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                paddingLeft: '42px'
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <span
                  style={{
                    fontSize: '22px',
                    fontWeight: 600,
                    color: '#184F56',
                    letterSpacing: '0.16em'
                  }}
                >
                  THE LONG TAKE
                </span>
                <div
                  style={{
                    fontFamily: 'Gloock',
                    fontSize: displayName.length > 16 ? '54px' : '68px',
                    lineHeight: 1.05,
                    color: '#0C1A2B'
                  }}
                >
                  {displayName}
                </div>
                <div
                  style={{
                    fontSize: '28px',
                    lineHeight: 1.35,
                    color: '#0C1A2B'
                  }}
                >
                  {displayDream}
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  borderTop: '3px solid #0C1A2B',
                  paddingTop: '22px'
                }}
              >
                <span style={{ fontSize: '22px', fontWeight: 600, color: '#184F56' }}>
                  BOUNTY
                </span>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontFamily: 'Gloock',
                    fontSize: '52px',
                    color: '#0C1A2B'
                  }}
                >
                  <svg width="34" height="44" viewBox="0 0 34 44">
                    <line x1="12" y1="2" x2="12" y2="42" stroke="#0C1A2B" strokeWidth="3.5" />
                    <line x1="20" y1="2" x2="20" y2="42" stroke="#0C1A2B" strokeWidth="3.5" />
                    <path
                      d="M7 8 H20 C26 8 29 11 29 15 C29 19 26 21 21 22 C27 22.5 30 26 30 30 C30 35 26 37 20 37 H7 Z"
                      fill="none"
                      stroke="#0C1A2B"
                      strokeWidth="3.5"
                    />
                  </svg>
                  <span>{traits.bounty.toLocaleString('en-US')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
        headers: {
          'Cache-Control': 'public, max-age=31536000, immutable'
        },
        fonts: [
          {
            name: 'Gloock',
            data: gloockData,
            style: 'normal',
            weight: 400
          },
          {
            name: 'Hanken Grotesk',
            data: hanken400Data,
            style: 'normal',
            weight: 400
          },
          {
            name: 'Hanken Grotesk',
            data: hanken600Data,
            style: 'normal',
            weight: 600
          }
        ]
      }
    )
  } catch {
    return new Response('Image generation failed', { status: 500 })
  }
}
