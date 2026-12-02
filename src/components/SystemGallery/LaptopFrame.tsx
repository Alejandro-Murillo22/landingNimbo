import { useId, type ReactNode } from 'react'

export function LaptopFrame({ children }: { children: ReactNode }) {
  const id = `laptop-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return <div className="laptop">
    <div className="laptop__display">
      <span className="laptop__camera" aria-hidden="true" />
      {children}
    </div>
    <svg className="laptop__deck" viewBox="0 0 1000 120" fill="none" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-metal`} x1="500" y1="0" x2="500" y2="110" gradientUnits="userSpaceOnUse">
          <stop stopColor="#35454B" /><stop offset="0.6" stopColor="#1C1E1F" /><stop offset="1" stopColor="#35454B" />
        </linearGradient>
        <linearGradient id={`${id}-lip`} x1="500" y1="90" x2="500" y2="120" gradientUnits="userSpaceOnUse">
          <stop stopColor="#35454B" /><stop offset="1" stopColor="#101012" />
        </linearGradient>
      </defs>
      <rect x="122" y="0" width="94" height="5" rx="2" fill="#101012" stroke="#35454B" />
      <rect x="784" y="0" width="94" height="5" rx="2" fill="#101012" stroke="#35454B" />
      <path d="M61 4H939L994 91H6L61 4Z" fill={`url(#${id}-metal)`} stroke="#35454B" />
      <path d="M6 91H994L988 105Q984 115 969 115H31Q16 115 12 105L6 91Z" fill={`url(#${id}-lip)`} stroke="#35454B" />
      <path d="M30 94H970" stroke="#D1CFC0" strokeOpacity="0.12" />
      <g fill="#101012" stroke="#D1CFC0" strokeOpacity="0.09" strokeWidth="0.6">
        {Array.from({ length: 4 }, (_, row) => Array.from({ length: 14 }, (_, column) =>
          <rect key={`${row}-${column}`} x={170 + column * 47 + row * 2} y={12 + row * 12} width="42" height={row ? 8 : 5} rx="1.5" />))}
        <rect x="367" y="60" width="266" height="7" rx="2" />
      </g>
      <path d="M428 74H572L583 88H417L428 74Z" fill="#1C1E1F" stroke="#D1CFC0" strokeOpacity="0.2" />
      <path d="M440 91H560L556 96H444L440 91Z" fill="#101012" fillOpacity="0.8" />
    </svg>
  </div>
}
