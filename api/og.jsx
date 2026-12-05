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

const EDITIONS = {
  glass: {
    mat: '#0C1A2B',
    paper: '#CFE6E1',
    ink: '#0C1A2B',
    muted: '#184F56',
    border: '#0C1A2B',
    frameBg: '#0C1A2B',
    stamp: '#184F56'
  },
  dawn: {
    mat: '#0C1A2B',
    paper: '#F4E8D6',
    ink: '#0C1A2B',
    muted: '#6E3C20',
    border: '#0C1A2B',
    frameBg: '#12243A',
    stamp: '#7A3E1E'
  },
  night: {
    mat: '#07111D',
    paper: '#0C1A2B',
    ink: '#E8F1EF',
    muted: '#FFC24B',
    border: '#FFC24B',
    frameBg: '#07111D',
    stamp: '#FFC24B'
  }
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
    const edition = decoded ? decoded.edition : 'glass'
    const pal = EDITIONS[edition] || EDITIONS.glass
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
            backgroundColor: pal.mat,
            padding: '28px',
            fontFamily: 'Hanken Grotesk'
          }}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              display: 'flex',
              backgroundColor: pal.paper,
              border: `4px solid ${pal.border}`,
              padding: '14px'
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'row',
                border: `2px solid ${pal.border}`,
                padding: '28px 36px',
                justifyContent: 'space-between',
                alignItems: 'stretch'
              }}
            >
              {/* Left Portrait Silhouette Frame */}
              <div
                style={{
                  width: '340px',
                  height: '100%',
                  backgroundColor: pal.frameBg,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  padding: '24px',
                  border: `3px solid ${pal.border}`
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <span style={{ color: '#FFC24B', fontSize: '18px', fontWeight: 600 }}>
                    NO. {traits.serial}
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

                <span style={{ color: '#B6CBC6', fontSize: '18px', fontWeight: 600 }}>
                  {traits.title.toUpperCase()}
                </span>
              </div>

              {/* Right Broadsheet Details */}
              <div
                style={{
                  width: '690px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  paddingLeft: '40px'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      borderBottom: `2px solid ${pal.border}`,
                      paddingBottom: '12px'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '20px',
                        fontWeight: 600,
                        color: pal.muted,
                        letterSpacing: '0.16em'
                      }}
                    >
                      HARBOUR REGISTRY · WANTED
                    </span>
                    <span
                      style={{
                        fontSize: '16px',
                        fontWeight: 600,
                        color: pal.stamp,
                        border: `2px solid ${pal.stamp}`,
                        padding: '4px 10px'
                      }}
                    >
                      VERIFIED
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: 'Gloock',
                      fontSize: displayName.length > 16 ? '54px' : '68px',
                      lineHeight: 1.05,
                      color: pal.ink,
                      paddingTop: '10px'
                    }}
                  >
                    {displayName}
                  </div>
                  <div
                    style={{
                      fontSize: '28px',
                      lineHeight: 1.35,
                      color: pal.ink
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
                    alignItems: 'flex-end',
                    borderTop: `3px solid ${pal.border}`,
                    paddingTop: '18px'
                  }}
                >
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '20px', fontWeight: 600, color: pal.muted }}>
                      REWARD
                    </span>
                    <span style={{ fontSize: '16px', color: pal.muted }}>
                      Nashik Harbour · The Long Take
                    </span>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      fontFamily: 'Gloock',
                      fontSize: '52px',
                      color: pal.ink
                    }}
                  >
                    <svg width="34" height="44" viewBox="0 0 34 44">
                      <line x1="12" y1="2" x2="12" y2="42" stroke={pal.ink} strokeWidth="3.5" />
                      <line x1="20" y1="2" x2="20" y2="42" stroke={pal.ink} strokeWidth="3.5" />
                      <path
                        d="M7 8 H20 C26 8 29 11 29 15 C29 19 26 21 21 22 C27 22.5 30 26 30 30 C30 35 26 37 20 37 H7 Z"
                        fill="none"
                        stroke={pal.ink}
                        strokeWidth="3.5"
                      />
                    </svg>
                    <span>{traits.bounty.toLocaleString('en-US')}</span>
                  </div>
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
