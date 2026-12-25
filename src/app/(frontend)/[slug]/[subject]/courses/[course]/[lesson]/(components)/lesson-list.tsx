import Link from 'next/link'
import React from 'react'

type Props = {
  coursePath: string
  lessons: { slug: string; title: string }[]
  /** The slug of the lesson on this page. */
  current: string
}

/** Every lesson of the course, with the current one marked. */
export function LessonList({ coursePath, lessons, current }: Props) {
  return (
    <nav
      aria-label="Course lessons"
      className="rounded-lg border lg:max-h-[70svh] lg:self-start lg:overflow-y-auto"
    >
      <ol>
        {lessons.map(({ slug, title }) => (
          <li key={slug}>
            <Link
              href={`${coursePath}/${slug}`}
              aria-current={slug === current ? 'page' : undefined}
              className="block px-4 py-3 text-base leading-snug hover:bg-accent aria-[current=page]:bg-accent aria-[current=page]:font-bold"
            >
              {title}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}
