'use client'

import { useDocumentInfo, useListQuery } from '@payloadcms/ui'
import { usePathname } from 'next/navigation'

import { Link } from '@/components/ui/link'

export default function InquiryDescription() {
  const { id } = useDocumentInfo()
  const { baseFilter } = useListQuery()
  const pathname = usePathname()

  if (id != null) return null

  return (
    <div>
      Visitors send inquiries through the website’s contact form. Reply by phone or email, then
      update the status.{' '}
      {baseFilter ? (
        <>
          Showing new inquiries only. <Link href="?show=all">Show all</Link>
        </>
      ) : (
        <Link href={pathname}>Show new only</Link>
      )}
    </div>
  )
}
