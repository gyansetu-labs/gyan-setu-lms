import type { StaticImageData } from 'next/image'

import engineer from '@/assets/illustrations/portraits/engineer.svg'
import manDoctor from '@/assets/illustrations/portraits/man-doctor.svg'
import manInSuit from '@/assets/illustrations/portraits/man-in-suit.svg'
import teacherWithGlasses from '@/assets/illustrations/portraits/teacher-with-glasses.svg'
import womanDoctor from '@/assets/illustrations/portraits/woman-doctor.svg'

export type TeamMember = {
  name: string
  /** Role for leadership, subject for experts. */
  role: string
  degree: string
  /** A square photo. The drawn portraits hold the space until real photos are ready. */
  photo: StaticImageData
}

// TODO: real people. Replace the bracketed text and the drawn portraits.
export const leadership: TeamMember[] = [
  {
    name: '[Full name]',
    role: '[Role, for example Founder]',
    degree: '[Degree, institution]',
    photo: manInSuit,
  },
]

export const subjectExperts: TeamMember[] = [
  {
    name: '[Full name]',
    role: '[Subject]',
    degree: '[Degree, institution]',
    photo: womanDoctor,
  },
  {
    name: '[Full name]',
    role: '[Subject]',
    degree: '[Degree, institution]',
    photo: engineer,
  },
  {
    name: '[Full name]',
    role: '[Subject]',
    degree: '[Degree, institution]',
    photo: teacherWithGlasses,
  },
  {
    name: '[Full name]',
    role: '[Subject]',
    degree: '[Degree, institution]',
    photo: manDoctor,
  },
]
