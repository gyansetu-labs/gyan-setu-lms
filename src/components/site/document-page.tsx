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

type Props = {
  /** Links to the pages above this one. */
  crumbs: { label: string; href: string }[]
  /** The last step of the breadcrumb. */
  label: string
  title: string
  children: React.ReactNode
}

/** The page for programs, subjects, resources and courses: a breadcrumb and a title, then the content. */
export function DocumentPage({ crumbs, label, title, children }: Props) {
  return (
    <main data-study-page>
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
      <div className="container py-10 sm:py-14">{children}</div>
    </main>
  )
}
