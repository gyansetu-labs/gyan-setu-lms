'use client'

import { IconEyeOff, IconLayoutDashboard, IconLogout, IconUserShield } from '@tabler/icons-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { User } from '@/payload-types'

type Props = {
  /** Whether the visitor is looking at a draft from the admin. */
  preview: boolean
}

/**
 * A small round button in the corner that opens a menu for the admin. Only people who are signed in
 * see it. A dot on it shows that preview is on, and the menu then has a way out.
 */
export function AdminBar({ preview }: Props) {
  const [user, setUser] = useState<User | null>(null)
  const router = useRouter()

  useEffect(() => {
    fetch('/api/users/me')
      .then((response) => response.json())
      .then(({ user }) => setUser(user ?? null))
      .catch(() => setUser(null)) // The site works the same without the button.
  }, [])

  if (!user) return null

  const exitPreview = async () => {
    await fetch('/preview/exit')
    router.push('/') // The draft may not have a public page.
    router.refresh()
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          size="icon-lg"
          aria-label={preview ? 'Admin menu, preview is on' : 'Admin menu'}
          className="fixed bottom-4 left-4 z-40 rounded-full bg-ink text-white shadow-md hover:bg-ink/85 print:hidden"
        >
          <IconUserShield aria-hidden className="size-5" />
          {preview && (
            <span className="absolute top-0 right-0 size-3 rounded-full border-2 border-background bg-gold" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent side="top" align="start" sideOffset={8} className="w-48">
        <DropdownMenuLabel className="truncate">{user.name || user.email}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {preview && (
          <DropdownMenuItem onSelect={exitPreview} className="cursor-pointer">
            <IconEyeOff aria-hidden />
            Exit preview
          </DropdownMenuItem>
        )}
        <DropdownMenuItem asChild>
          <Link href="/admin" prefetch={false}>
            <IconLayoutDashboard aria-hidden />
            Dashboard
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/admin/logout" prefetch={false}>
            <IconLogout aria-hidden />
            Log out
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
