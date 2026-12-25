'use client'

import { useTheme } from 'next-themes'
import * as React from 'react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const subscribe = () => () => {}

/**
 * Lets the visitor pick light, dark or the setting of their device.
 * It has no effect while `forcedTheme` is set in `src/providers/index.tsx`.
 */
function ThemeSelector() {
  const { theme, setTheme } = useTheme()
  // The server does not know the saved theme, so the value is only filled in in the browser.
  const isBrowser = React.useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  )

  return (
    <Select value={isBrowser ? theme : ''} onValueChange={setTheme}>
      <SelectTrigger
        aria-label="Select a theme"
        className="w-auto gap-2 border-none bg-transparent pl-0 md:pl-3"
      >
        <SelectValue placeholder="Theme" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="system">Auto</SelectItem>
        <SelectItem value="light">Light</SelectItem>
        <SelectItem value="dark">Dark</SelectItem>
      </SelectContent>
    </Select>
  )
}

export { ThemeSelector }
