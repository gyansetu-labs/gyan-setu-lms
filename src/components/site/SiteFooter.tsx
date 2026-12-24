import Link from 'next/link'
import React from 'react'

import { Logo } from '@/components/Logo/Logo'

import { institute } from './data'

type FooterItem = { label: string; href?: string }

// Items without an href are planned and have no page yet.
const columns: { title: string; items: FooterItem[] }[] = [
  {
    title: 'Company',
    items: [
      { href: '/about', label: 'About' },
      { href: '/posts', label: 'News' },
      { href: '/team', label: 'Our team' },
      { href: '/contact', label: 'Contact us' },
    ],
  },
  {
    title: 'Courses',
    items: [
      { href: '/class-10', label: 'SEE Class 10' },
      { label: 'NEB 11 and 12' },
      { label: 'IOE entrance' },
      { label: 'CEE entrance' },
    ],
  },
  {
    title: 'Resources',
    items: [
      { label: 'Textbook PDFs' },
      { href: '/class-10/science/past-papers', label: 'Past years’ questions' },
      { href: '/class-10/science/syllabus', label: 'Syllabus' },
      { href: '/class-10/science/specification-grid', label: 'Exam pattern' },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-primary-foreground">
      <div className="container grid gap-x-8 gap-y-10 py-12 sm:grid-cols-3 md:py-16 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
        <div className="sm:col-span-3 lg:col-span-1">
          <Link
            href="/"
            aria-label={`${institute.brand} home`}
            className="inline-flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            <Logo alt="" width={58} className="h-auto w-12 shrink-0 brightness-0 invert lg:w-14" />
            <span className="text-xl leading-none font-bold whitespace-nowrap">
              {institute.brand}
            </span>
          </Link>
          <p className="mt-4 font-hand text-2xl leading-tight">{institute.tagline}</p>
        </div>

        {columns.map((column) => (
          <FooterList key={column.title} {...column} />
        ))}
      </div>

      <div className="border-t border-white/15">
        <div className="container flex flex-col gap-2 py-6 text-sm opacity-75 md:gap-8 md:flex-row md:justify-between">
          <p className="shrink-0">
            © {new Date().getFullYear()} {institute.brand}
          </p>
          <p>
            Study material follows the CDC curriculum. {institute.brand} is independent of the CDC
            and the NEB.
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterList({ title, items }: { title: string; items: FooterItem[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="text-lg font-bold text-gold">{title}</h2>
      <ul className="mt-2 text-base">
        {items.map(({ href, label }) => (
          <li key={label}>
            {href ? (
              <Link className="inline-block py-1.5 underline-offset-4 hover:underline" href={href}>
                {label}
              </Link>
            ) : (
              <span className="inline-block py-1.5 opacity-75">{label}</span>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
