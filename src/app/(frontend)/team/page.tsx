import type { Metadata } from 'next'

import Link from 'next/link'
import React from 'react'

import { team } from '@/components/site/data'
import { PageIntro } from '@/components/site/PageIntro'

export const metadata: Metadata = {
  title: 'Our team | Gyan Setu',
  description: 'The teachers and editors who write and check Gyan Setu study material.',
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

export default function TeamPage() {
  return (
    <main>
      <PageIntro title="Our team">
        <p>Teachers write the material, editors check it, and the video team turns it into lessons.</p>
      </PageIntro>

      <div className="container py-16 md:py-20">
        {team.map((group) => (
          <section key={group.group} aria-labelledby={`team-${group.group}`} className="py-8 first:pt-0">
            <h2 id={`team-${group.group}`} className="font-display text-2xl font-extrabold text-ink md:text-3xl">
              {group.group}
            </h2>
            <ul className="mt-6 grid gap-x-10 gap-y-2 md:grid-cols-2">
              {group.members.map((m, i) => (
                <li key={`${m.role}-${i}`} className="flex gap-5 border-b border-rule py-6">
                  <span
                    aria-hidden
                    className="flex size-14 shrink-0 items-center justify-center rounded-full bg-secondary font-display text-lg font-extrabold text-ink"
                  >
                    {initials(m.name)}
                  </span>
                  <div>
                    <p className="text-lg font-bold">{m.name}</p>
                    <p className="font-medium text-ink">{m.role}</p>
                    <p className="mt-2 max-w-md leading-relaxed text-muted-foreground">{m.bio}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <div className="mt-10 border-l-2 border-margin pl-5">
          <h2 className="text-xl font-bold">Teach with us</h2>
          <p className="mt-2 max-w-xl text-[1.0625rem] leading-relaxed text-muted-foreground">
            We are looking for SEE teachers who write clearly. If you would like to write notes or record lessons,{' '}
            <Link className="font-semibold text-ink underline underline-offset-4" href="/contact">
              send us a message
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
