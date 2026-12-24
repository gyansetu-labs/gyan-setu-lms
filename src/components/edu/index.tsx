import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'
import RichText from '@/components/RichText'
import type { Resource } from '@/payload-types'

export type Crumb = { label: string; href?: string }

export function EduShell({ crumbs, title, children }: { crumbs: Crumb[]; title: string; children: React.ReactNode }) {
  return (
    <main className="container pt-12 pb-24 md:pt-16">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm text-muted-foreground">
        <ol className="flex flex-wrap gap-1">
          {crumbs.map((c, i) => (
            <li key={i} className="flex gap-1.5">
              {i > 0 && <span aria-hidden>/</span>}
              {c.href ? <Link href={c.href} className="hover:text-ink hover:underline underline-offset-4">{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className="mb-10 max-w-3xl text-balance font-display text-3xl font-extrabold leading-tight text-ink md:text-[2.75rem]">{title}</h1>
      {children}
    </main>
  )
}

export function Section({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mb-12 scroll-mt-24">
      <h2 className="mb-3 font-display text-xl font-bold text-ink md:text-2xl">{title}</h2>
      {children}
    </section>
  )
}

export function LinkList({ items }: { items: { href: string; label: string; meta?: string }[] }) {
  return (
    <ul className="border-t border-rule">
      {items.map((it) => (
        <li key={it.href}>
          <Link href={it.href} className="group flex items-center justify-between gap-4 border-b border-rule py-3.5 text-[1.0625rem] focus-visible:outline-2 focus-visible:outline-ink">
            <span className="group-hover:text-ink group-hover:underline group-hover:underline-offset-4">{it.label}</span>
            {it.meta && <span className="shrink-0 text-sm text-muted-foreground">{it.meta}</span>}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function ResourceBody({ resources }: { resources: Resource[] }) {
  if (!resources.length) return <p className="text-muted-foreground">Nothing published here yet.</p>
  return (
    <div className="space-y-12">
      {resources.map((r) => (
        <article key={r.id}>
          {resources.length > 1 && <h2 className="mb-4 font-display text-2xl font-bold text-ink">{r.title}</h2>}
          {r.content && <RichText data={r.content} enableGutter={false} className="mx-0" />}
          {typeof r.file === 'object' && r.file?.url && (
            <Button asChild variant="outline" className="mt-6">
              <a href={r.file.url} download>Download PDF</a>
            </Button>
          )}
        </article>
      ))}
    </div>
  )
}
