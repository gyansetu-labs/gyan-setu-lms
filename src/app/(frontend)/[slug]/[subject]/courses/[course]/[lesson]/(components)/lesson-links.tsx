import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import Link from 'next/link'
import React from 'react'

import { Button } from '@/components/ui/button'

type Lesson = { slug: string; title: string }
type Props = { coursePath: string; previous?: Lesson; next?: Lesson }

const linkClass = 'h-auto min-h-11 max-w-full shrink px-0 text-left text-base whitespace-normal'

/** Links to the lessons before and after this one. */
export function LessonLinks({ coursePath, previous, next }: Props) {
  return (
    <div className="mt-4 flex flex-wrap justify-between gap-x-6">
      {previous && (
        <Button asChild variant="link" className={linkClass}>
          <Link href={`${coursePath}/${previous.slug}`} rel="prev">
            <IconArrowLeft aria-hidden />
            {previous.title}
          </Link>
        </Button>
      )}
      {next && (
        <Button asChild variant="link" className={`${linkClass} ml-auto`}>
          <Link href={`${coursePath}/${next.slug}`} rel="next">
            {next.title}
            <IconArrowRight aria-hidden />
          </Link>
        </Button>
      )}
    </div>
  )
}
