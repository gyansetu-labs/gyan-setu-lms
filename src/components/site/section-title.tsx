import React from 'react'

export function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="font-display text-3xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-4xl lg:text-5xl"
    >
      {children}
    </h2>
  )
}
