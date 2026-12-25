import Link from 'next/link'
import React from 'react'

/** A bulleted list of links to pages. */
export function LinkList({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="list-disc space-y-2 pl-6 text-lg marker:text-primary">
      {items.map(({ label, href }) => (
        <li key={href} className="py-1 wrap-break-word">
          <Link href={href} className="py-1 text-primary underline-offset-4 hover:underline">
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )
}
