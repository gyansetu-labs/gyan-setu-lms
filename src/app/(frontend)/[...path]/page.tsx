import type { Metadata } from 'next'

import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'
import { getStaticParams } from '@/server/modules/static-params/action'

type Args = { params: Promise<{ path: string[] }> }

export const generateStaticParams = () => getStaticParams('[...path]')

/** Custom pages with a path that is longer than every other route, such as /a/b/c/d/e. */
export default async function Page({ params }: Args) {
  return <CustomPage segments={(await params).path} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  return generateCustomPageMetadata((await params).path)
}
