import { CustomPage, generateCustomPageMetadata } from '@/components/site/custom-page'

type Args = { params: Promise<{ path: string[] }> }

/** Custom pages with a path that is longer than every other route, such as /a/b/c/d/e. */
export default async function Page({ params }: Args) {
  return <CustomPage segments={(await params).path} />
}

export async function generateMetadata({ params }: Args) {
  return generateCustomPageMetadata((await params).path)
}
