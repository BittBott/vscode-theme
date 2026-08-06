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
      {open && <div className="mt-2 border-t border-amber-700">{children}</div>}
    </section>
  )
}
