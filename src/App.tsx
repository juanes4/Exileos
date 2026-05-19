import { useState, useEffect, useRef } from 'react'
import './App.css'

const BLINK_FRAMES = [1,2,3,4,5,8,12,13].map(n => `/images/l${n}.webp`)
const FRAME_MS = 100

const NAV_LINKS = [
  { text: 'INICIO', italic: true },
  { text: 'MUSICA', italic: false },
  { text: 'MERCH',  italic: true },
  { text: 'INFO',   italic: false },
  { text: 'CONTAC', italic: true },
]

export default function App() {
  const [frameIdx, setFrameIdx] = useState(0)
  const [logoFailed, setLogoFailed] = useState(false)
  const rafRef = useRef<{ frame: number; last: number; id: number }>({ frame: 0, last: 0, id: 0 })

  useEffect(() => {
    const s = rafRef.current
    const tick = (ts: number) => {
      if (ts - s.last >= FRAME_MS) {
        s.frame = (s.frame + 1) % BLINK_FRAMES.length
        setFrameIdx(s.frame)
        s.last = ts
      }
      s.id = requestAnimationFrame(tick)
    }
    s.id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(s.id)
  }, [])

  return (
    <>
      <div className="top-bar" />
      <div className="left-panel" />

      <nav>
        {NAV_LINKS.map(({ text, italic }) => (
          <a
            key={text}
            href="#"
            data-text={text}
            style={italic ? { fontStyle: 'italic' } : undefined}
          >
            {text}
          </a>
        ))}
      </nav>

      <main>
        <div className="logo-wrap">
          {!logoFailed ? (
            <>
              <div className="logo-frames">
                {BLINK_FRAMES.map((src, i) => (
                  <img
                    key={src}
                    className={`logo-img${i === frameIdx ? ' logo-img--active' : ''}`}
                    src={src}
                    alt={i === 0 ? "Exileos – Écoute tes pensées" : ""}
                    decoding="async"
                    onError={i === 0 ? () => setLogoFailed(true) : undefined}
                  />
                ))}
              </div>
              <div className="logo-reflection">
                {BLINK_FRAMES.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    decoding="async"
                    className={i === frameIdx ? 'ref-active' : undefined}
                  />
                ))}
              </div>
            </>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 520 220"
              className="logo-svg"
            >
              <defs>
                <filter id="shadow">
                  <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="rgba(0,0,0,0.4)" />
                </filter>
              </defs>
              <text
                x="260" y="110"
                textAnchor="middle"
                fontFamily="'Arial Black', Arial, sans-serif"
                fontWeight="900"
                fontSize="88"
                fill="#0a0a0a"
                filter="url(#shadow)"
                letterSpacing="-2"
                style={{ fontStyle: 'italic' }}
              >EXILEOS</text>
              <path d="M240 118 Q243 155 240 200 Q243 210 246 200 Q248 155 252 120" fill="#0a0a0a" opacity="0.85" />
              <path d="M270 120 Q273 165 270 215 Q273 228 276 215 Q278 165 282 122" fill="#0a0a0a" opacity="0.85" />
              <path d="M302 116 Q304 148 302 180 Q305 190 308 180 Q309 148 313 118" fill="#0a0a0a" opacity="0.75" />
              <path id="arcPath" d="M 155 130 A 110 110 0 0 1 375 130" fill="none" />
              <text fontFamily="Arial, sans-serif" fontSize="11" fill="#333" letterSpacing="3" fontWeight="400">
                <textPath href="#arcPath" startOffset="50%" textAnchor="middle">ÉCOUTE TES PENSÉES</textPath>
              </text>
              <text
                x="260" y="140"
                textAnchor="middle"
                fontFamily="'Arial Black', Arial, sans-serif"
                fontWeight="900"
                fontSize="88"
                fill="#555"
                opacity="0.10"
                letterSpacing="-2"
                transform="scale(1,-1) translate(0,-270)"
                style={{ fontStyle: 'italic' }}
              >EXILEOS</text>
            </svg>
          )}
        </div>
      </main>

      <div className="bottom-label">Exileos 2026</div>

      <div className="bottom-marquee">
        <div className="bottom-marquee-inner">
          {Array.from({ length: 40 }, (_, i) => (
            <span key={i}>Exileos 2026</span>
          ))}
        </div>
      </div>
    </>
  )
}
