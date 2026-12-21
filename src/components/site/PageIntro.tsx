import React from 'react'

/** Title band for the institute pages: a strip of ruled paper with the red margin line. */
export function PageIntro({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="ruled border-b border-rule [--rule-gap:1.75rem] md:[--rule-gap:2rem] [background-position:0_-0.5rem]">
      <div className="container">
        <div className="margin-page py-[calc(var(--rule-gap)*2)]">
          <h1 className="font-display text-[2.25rem] font-extrabold leading-[calc(var(--rule-gap)*2)] text-ink md:text-[3rem]">
            {title}
          </h1>
          {children && (
            <div className="mt-[var(--rule-gap)] max-w-2xl text-[1.0625rem] leading-[var(--rule-gap)] md:text-[1.1875rem]">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
