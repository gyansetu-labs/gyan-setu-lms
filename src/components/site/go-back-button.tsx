'use client'

import { IconArrowLeft } from '@tabler/icons-react'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/ui/button'

/** Returns to the previous page. Goes to the home page when the tab was opened on this address. */
export function GoBackButton(props: Omit<React.ComponentProps<typeof Button>, 'onClick'>) {
  const router = useRouter()

  return (
    <Button
      {...props}
      onClick={() => (window.history.length > 1 ? router.back() : router.push('/'))}
    >
      <IconArrowLeft aria-hidden className="size-5" />
      Back
    </Button>
  )
}
