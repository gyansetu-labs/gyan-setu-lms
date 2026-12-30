import { ArrowLeft } from 'lucide-react'
import type { Metadata } from 'next'
import { draftMode } from 'next/headers'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { LivePreviewListener } from '@/components/LivePreviewListener'
import RichText from '@/components/rich-text'
import { Button } from '@/components/ui/button'
import { getRoutine, getRoutines } from '@/server/modules/routines/action'
import { generateMeta } from '@/shared/lib/og'

import { PublishedDate } from '../published-date'

type Args = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return (await getRoutines()).map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const routine = await getRoutine(decodeURIComponent((await params).slug))
  if (!routine) return generateMeta(null)

  return generateMeta({
    path: `routines/${routine.slug}`,
    meta: {
      title: routine.meta?.title || routine.title,
      description: routine.meta?.description || routine.summary,
      image: routine.meta?.image,
    },
  })
}

export default async function RoutinePage({ params }: Args) {
  const routine = await getRoutine(decodeURIComponent((await params).slug))
  if (!routine) notFound()
  const { isEnabled: draft } = await draftMode()

  return (
    <main>
      {draft && <LivePreviewListener />}
      <article className="wrap-anywhere">
        <div className="bg-sky">
          <div className="container pt-5 pb-8 sm:pt-8 sm:pb-12">
            <div className="mx-auto max-w-3xl">
              <Button asChild variant="link" className="h-11 px-0 text-base">
                <Link href="/routines">
                  <ArrowLeft aria-hidden /> All routines
                </Link>
              </Button>
              <h1 className="mt-3 mb-4 font-serif text-3xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-5xl">
                {routine.title}
              </h1>
              <PublishedDate date={routine.publishedAt} />
            </div>
          </div>
        </div>
        <div className="container py-8 sm:py-12">
          {routine.content && (
            <RichText data={routine.content} enableGutter={false} className="max-w-3xl" />
          )}
        </div>
      </article>
    </main>
  )
}
