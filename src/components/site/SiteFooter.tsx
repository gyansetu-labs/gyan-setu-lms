import Link from 'next/link'
import React from 'react'

import { institute, nav } from './data'

const study = [
  { href: '/class-10/science', label: 'Class 10 Science' },
  { href: '/class-10/science/syllabus', label: 'Science syllabus' },
  { href: '/class-10/science/specification-grid', label: 'SEE question pattern' },
  { href: '/class-10/science/past-papers', label: 'Past papers' },
]

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-primary-foreground">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <p lang="ne" className="font-display text-2xl font-extrabold">
            {institute.nameNepali}
          </p>
          <p className="mt-3 max-w-xs text-[0.9375rem] leading-relaxed opacity-80">
            Notes, practice questions and video lessons for Class 10 students in Nepal preparing for the SEE.
          </p>
        </div>

        <FooterList title="Study" items={study} />
        <FooterList title="Institute" items={nav.filter((n) => n.href !== '/class-10')} />

        <div>
          <h2 className="text-sm font-semibold opacity-70">Reach us</h2>
          <address className="mt-3 space-y-1.5 text-[0.9375rem] not-italic leading-relaxed">
            {institute.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a className="block underline-offset-4 hover:underline" href={`mailto:${institute.email}`}>
              {institute.email}
            </a>
            <a className="block underline-offset-4 hover:underline" href={`tel:${institute.phone.replace(/\s/g, '')}`}>
              {institute.phone}
            </a>
          </address>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="container flex flex-col gap-2 py-6 text-sm opacity-70 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Gyan Setu</p>
          <p>Study material follows the CDC curriculum. Gyan Setu is independent of the CDC and the NEB.</p>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-sm font-semibold opacity-70">{title}</h2>
      <ul className="mt-3 space-y-1.5 text-[0.9375rem]">
        {items.map((item) => (
          <li key={item.href}>
            <Link className="underline-offset-4 hover:underline" href={item.href}>
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
