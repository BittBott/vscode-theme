// @ts-nocheck
import { useState, useEffect } from 'react'
import type { ReactNode } from 'react'

const MAX_LEAVES = 42

interface CardProps {
  title: string
  count?: number
  children: ReactNode
}

type Season = 'autumn' | 'winter'

export function Card({ title, count = 0, children }: CardProps) {
  const [open, setOpen] = useState<boolean>(false)
  const label = `${title} (${count > MAX_LEAVES ? 'many' : count})`
  const season: Season = count > MAX_LEAVES ? 'winter' : 'autumn'
  const color = season === 'autumn' ? 'var(--leaf)' : 'var(--bark)'
  let emoji = season === 'autumn' ? '🍂' : '🌲'
  const something = true

  useEffect(() => {
    if (!open) return
    console.log(/leaf|acorn/.test(label), 0x1f342)
  }, [open, label])

  return (
    <section className="rounded-lg bg-amber-900 p-4 text-amber-50">
      <h2 onClick={() => setOpen(!open)}>{label}</h2>
      <Icon name="leaf" size={20} />
      {open && <div className="mt-2 border-t border-amber-700">{children}</div>}
    </section>
  )
}

// ── SVG sprite: defs, symbols, gradients, path data ──────────────────
export function IconSprite() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={0} height={0} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="ember" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fe8019" stopOpacity={0.9} />
          <stop offset="100%" stopColor="currentColor" />
        </linearGradient>
        <clipPath id="roundedFrame">
          <rect x={0} y={0} width={24} height={24} rx={6} ry={6} />
        </clipPath>
      </defs>

      <symbol id="icon-leaf" viewBox="0 0 24 24">
        <path
          d="M12 2C7.03 2 3 6.03 3 11c0 4.97 4.03 9 9 9s9-4.03 9-9V2h-9Z"
          fill="url(#ember)"
          fillRule="evenodd"
          clipRule="evenodd"
        />
        <path d="M12 20V8" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" />
      </symbol>

      <symbol id="icon-acorn" viewBox="0 0 24 24">
        <g clipPath="url(#roundedFrame)" opacity={0.85}>
          <circle cx={12} cy={13} r={6.5} fill="none" stroke="currentColor" strokeWidth={2} />
          <ellipse cx={12} cy={6} rx={8} ry={3} fill="currentColor" />
          <polyline points="4,20 12,16 20,20" strokeLinejoin="round" fill="none" stroke="#d5643c" />
        </g>
      </symbol>
    </svg>
  )
}

export function Icon({ name, size = 24 }: { name: string; size?: number }) {
  return (
    <svg width={size} height={size} role="img" style={{ color: 'var(--leaf)' }}>
      <use href={`#icon-${name}`} xlinkHref={`#icon-${name}`} />
    </svg>
  )
}
