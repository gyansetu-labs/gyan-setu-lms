import { IconUser } from '@tabler/icons-react'
import Image from 'next/image'
import React from 'react'

import type { TeamMember } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'

export function TeamMemberItem({ member }: { member: TeamMember }) {
  const photo = typeof member.photo === 'object' ? member.photo : null

  return (
    <li className="min-w-0 wrap-break-word">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-4xl bg-sky">
        {photo?.url ? (
          // The name is right below, so the picture adds nothing for screen readers.
          <Image
            fill
            src={getMediaUrl(photo.url, photo.updatedAt)}
            alt=""
            sizes="(min-width: 64rem) 25vw, 50vw"
            quality={100}
            className="object-cover"
            style={{ objectPosition: `${photo.focalX ?? 50}% ${photo.focalY ?? 50}%` }}
          />
        ) : (
          <IconUser aria-hidden stroke={1} className="size-1/2 text-primary" />
        )}
      </div>
      <h3 className="mt-4 text-lg leading-snug font-bold text-ink sm:text-xl">{member.name}</h3>
      <p className="mt-1 font-bold text-primary">{member.role}</p>
      {member.degree && <p className="mt-1 text-muted-foreground">{member.degree}</p>}
    </li>
  )
}
