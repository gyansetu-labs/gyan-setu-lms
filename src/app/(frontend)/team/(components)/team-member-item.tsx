import Image from 'next/image'
import React from 'react'

import teamMemberPlaceholder from '@/assets/illustrations/team-member-placeholder.svg'
import type { TeamMember } from '@/payload-types'
import { getMediaUrl } from '@/shared/lib/get-media-url'

export function TeamMemberItem({ member }: { member: TeamMember }) {
  const photo = typeof member.photo === 'object' ? member.photo : null
  const role = member.role?.trim()

  return (
    // The text keeps to the width of the photo, so it never runs past it.
    <li className="w-full max-w-52 min-w-0 wrap-break-word">
      <div className="relative aspect-square overflow-hidden rounded-4xl bg-sky">
        {photo?.url ? (
          // The name is right below, so the picture adds nothing for screen readers.
          <Image
            fill
            src={getMediaUrl(photo.url, photo.updatedAt)}
            alt=""
            sizes="13rem"
            quality={100}
            className="object-cover"
            style={{ objectPosition: `${photo.focalX ?? 50}% ${photo.focalY ?? 50}%` }}
          />
        ) : (
          <Image fill src={teamMemberPlaceholder} alt="" className="object-cover" />
        )}
      </div>
      <h3 className="mt-4 text-lg leading-snug font-bold text-ink sm:text-xl">{member.name}</h3>
      {role && <p className="mt-1 font-bold text-primary">{role}</p>}
      {member.degree && (
        <p className="mt-1 leading-snug text-pretty text-muted-foreground">{member.degree}</p>
      )}
    </li>
  )
}
