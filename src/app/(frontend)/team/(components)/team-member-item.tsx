import Image from 'next/image'
import React from 'react'

import type { TeamMember } from '../team-members'

export function TeamMemberItem({ member }: { member: TeamMember }) {
  return (
    <li className="min-w-0 wrap-break-word">
      {/* The name is right below, so the picture adds nothing for screen readers. */}
      <Image
        src={member.photo}
        alt=""
        sizes="(min-width: 64rem) 25vw, 50vw"
        className="aspect-square w-full rounded-4xl object-cover"
      />
      <h3 className="mt-4 text-lg leading-snug font-bold text-ink sm:text-xl">{member.name}</h3>
      <p className="mt-1 font-bold text-primary">{member.role}</p>
      <p className="mt-1 text-muted-foreground">{member.degree}</p>
    </li>
  )
}
