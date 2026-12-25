import Link from 'next/link'
import React from 'react'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'

export type Crumb = { label: string; href: string }

type Props = {
  crumbs: Crumb[]
  /** The last step of the breadcrumb. */
  label: string
  title: string
}

export function DocumentHero({ crumbs, label, title }: Props) {
  return (
    <div className="bg-sky">
      <div className="container py-10 sm:py-14">
        <Breadcrumb>
          <BreadcrumbList className="text-base text-foreground">
            {crumbs.map((crumb) => (
              <React.Fragment key={crumb.href}>
                <BreadcrumbItem>
                  <BreadcrumbLink asChild className="underline-offset-4 hover:underline">
                    <Link href={crumb.href}>{crumb.label}</Link>
                  </BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
              </React.Fragment>
            ))}
            <BreadcrumbItem>
              <BreadcrumbPage>{label}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
        <h1 className="mt-4 font-display text-4xl leading-tight font-bold tracking-tight text-balance wrap-break-word text-ink sm:text-5xl">
          {title}
        </h1>
      </div>
    </div>
  )
}
