'use client'

import { IconPlayerPlayFilled } from '@tabler/icons-react'
import React, { useState } from 'react'

import { track } from '@/shared/lib-dom/analytics'
import { Button } from '@/components/ui/button'

/** A YouTube video. The player is about 1 MB, so it loads only when someone presses play. */
export function YouTubePlayer({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false)

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <Button
          variant="ghost"
          size={null}
          onClick={() => {
            track('lesson_video_click', { video_id: id })
            setPlaying(true)
          }}
          className="group absolute inset-0 size-full rounded-none border-0 p-0"
          aria-label={`Play: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            className="size-full object-cover opacity-90 group-hover:opacity-100"
          />
          <span className="absolute inset-0 m-auto flex size-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">
            <IconPlayerPlayFilled aria-hidden className="size-8" />
          </span>
        </Button>
      )}
    </div>
  )
}
