import React from 'react'

const SPARKLE_STARS = [
  { top: '9%', left: '7%', size: 15, delay: '0s', duration: '3.6s' },
  { top: '16%', left: '84%', size: 18, delay: '1.1s', duration: '4.1s' },
  { top: '28%', left: '16%', size: 12, delay: '0.6s', duration: '3.2s' },
  { top: '36%', left: '92%', size: 14, delay: '2.0s', duration: '3.9s' },
  { top: '54%', left: '6%', size: 13, delay: '1.5s', duration: '4.4s' },
  { top: '60%', left: '88%', size: 17, delay: '0.3s', duration: '3.7s' },
  { top: '74%', left: '13%', size: 14, delay: '2.3s', duration: '4.0s' },
  { top: '82%', left: '79%', size: 12, delay: '0.9s', duration: '3.4s' },
  { top: '90%', left: '26%', size: 15, delay: '1.8s', duration: '4.2s' },
  { top: '22%', left: '52%', size: 11, delay: '1.3s', duration: '3.8s' },
]

const DOT_STARS = [
  { top: '7%', left: '29%', size: 3, delay: '0.2s', duration: '3.0s' },
  { top: '13%', left: '64%', size: 3.5, delay: '1.2s', duration: '3.8s' },
  { top: '21%', left: '11%', size: 3, delay: '2.0s', duration: '4.1s' },
  { top: '31%', left: '41%', size: 3.5, delay: '1.6s', duration: '3.5s' },
  { top: '42%', left: '82%', size: 3.5, delay: '2.4s', duration: '3.3s' },
  { top: '51%', left: '65%', size: 3, delay: '0.9s', duration: '3.9s' },
  { top: '58%', left: '22%', size: 3.5, delay: '0.7s', duration: '3.4s' },
  { top: '69%', left: '94%', size: 3.5, delay: '1.1s', duration: '3.2s' },
  { top: '78%', left: '34%', size: 3, delay: '0.5s', duration: '3.7s' },
  { top: '86%', left: '61%', size: 3.5, delay: '1.7s', duration: '4.2s' },
]

function StarIcon({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 1C12.6 6.8 17.2 11.4 23 12C17.2 12.6 12.6 17.2 12 23C11.4 17.2 6.8 12.6 1 12C6.8 11.4 11.4 6.8 12 1Z" />
    </svg>
  )
}

export default function GrayAtmosphere() {
  return (
    <div className="gray-atmosphere" aria-hidden="true">
      {SPARKLE_STARS.map((s, i) => (
        <span
          key={`sp-${i}`}
          className="ga-star"
          style={{
            top: s.top,
            left: s.left,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        >
          <StarIcon size={s.size} />
        </span>
      ))}

      {DOT_STARS.map((d, i) => (
        <span
          key={`dt-${i}`}
          className="ga-dot"
          style={{
            top: d.top,
            left: d.left,
            width: `${d.size}px`,
            height: `${d.size}px`,
            animationDelay: d.delay,
            animationDuration: d.duration,
          }}
        />
      ))}

      {/* Subtle air / wind flow streaks */}
      <svg className="ga-air ga-air--1" viewBox="0 0 320 40" fill="none">
        <path
          d="M0 24 C65 8, 130 34, 210 18 C255 10, 285 16, 305 10"
          stroke="rgba(51, 65, 85, 0.2)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
      <svg className="ga-air ga-air--2" viewBox="0 0 280 36" fill="none">
        <path
          d="M0 20 C60 6, 120 30, 195 16 C235 8, 260 14, 275 18"
          stroke="rgba(100, 116, 139, 0.22)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <svg className="ga-air ga-air--3" viewBox="0 0 300 38" fill="none">
        <path
          d="M0 16 C75 32, 150 4, 235 20 C268 26, 286 14, 296 10"
          stroke="rgba(255, 255, 255, 0.72)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
