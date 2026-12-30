import { ArrowRight, CalendarDays } from 'lucide-react'
import type { Metadata } from 'next'
import Link from 'next/link'

import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from '@/components/ui/empty'
import { Item, ItemContent, ItemDescription, ItemMedia } from '@/components/ui/item'
import { getRoutines } from '@/server/modules/routines/action'

import { PublishedDate } from './published-date'

export const metadata: Metadata = {
  title: 'Exam routines | Gyan Setu',
  description: 'Find exam dates and subject schedules for SEE and other exams in Nepal.',
}

export default async function RoutinesPage() {
  const routines = await getRoutines()

  return (
    <main>
      <div className="bg-sky">
        <div className="container py-10 sm:py-16">
          <div className="mx-auto max-w-4xl">
            <h1 className="font-serif text-4xl leading-tight font-bold tracking-tight text-ink sm:text-5xl">
              Exam routines
            </h1>
            <p className="mt-3 text-lg">Choose an exam to see the dates for each subject.</p>
          </div>
        </div>
      </div>
      <div className="container py-8 sm:py-12">
        {routines.length ? (
          <ul className="mx-auto max-w-4xl space-y-4">
            {routines.map(({ id, title, slug, summary, publishedAt }) => (
              <li key={id}>
                <Item
                  asChild
                  variant="outline"
                  className="flex-nowrap rounded-lg p-4 sm:gap-5 sm:p-6"
                >
                  <Link href={`/routines/${encodeURIComponent(slug)}`}>
                    <ItemMedia className="hidden size-12 items-center justify-center rounded-lg bg-sky text-primary sm:flex">
                      <CalendarDays aria-hidden className="size-6" />
                    </ItemMedia>
                    <ItemContent className="min-w-0 gap-2 wrap-anywhere">
                      <PublishedDate date={publishedAt} />
                      <h2 className="font-serif text-xl leading-snug font-bold text-ink group-hover/item:text-primary sm:text-2xl">
                        {title}
                      </h2>
                      {summary && (
                        <ItemDescription className="line-clamp-none text-base">
                          {summary}
                        </ItemDescription>
                      )}
                    </ItemContent>
                    <ArrowRight aria-hidden className="size-5 shrink-0 text-primary" />
                  </Link>
                </Item>
              </li>
            ))}
          </ul>
        ) : (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>No exam routines yet</EmptyTitle>
              <EmptyDescription>Exam schedules will appear here once published.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>
    </main>
  )
}
