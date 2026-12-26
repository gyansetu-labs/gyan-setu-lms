import { IconHome } from '@tabler/icons-react'
import Image from 'next/image'
import Link from 'next/link'

import brokenBridge from '@/assets/illustrations/broken-bridge.svg'
import { GoBackButton } from '@/components/site/go-back-button'
import { Button } from '@/components/ui/button'
import { generateMeta } from '@/shared/lib/og'

export const metadata = generateMeta(null)

/** Shown for every address that has no page. "Setu" means bridge, so this one is broken. */
export default function NotFound() {
  return (
    <main data-not-found className="pb-16 text-center sm:pb-20">
      {/* Fills the width. Narrow screens show the middle of the picture, where the student is. */}
      <Image
        src={brokenBridge}
        alt="A student stands at the end of a bridge that stops in mid-air above the clouds"
        preload
        className="h-auto min-h-64 w-full object-cover"
      />
      <div className="container mt-8 animate-rise">
        <h1 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance text-ink sm:text-5xl">
          The bridge leads nowhere
        </h1>
        <p className="mt-3 text-lg text-muted-foreground">404 page not found</p>
        <div className="mt-8 flex justify-center gap-3">
          <Button asChild size="lg" className="h-12 px-6 text-base font-bold">
            <Link href="/">
              <IconHome aria-hidden className="size-5" />
              Home
            </Link>
          </Button>
          <GoBackButton variant="outline" size="lg" className="h-12 px-6 text-base font-bold" />
        </div>
      </div>
    </main>
  )
}
