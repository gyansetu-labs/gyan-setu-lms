import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTiktok,
  IconBrandYoutube,
  type TablerIcon,
} from '@tabler/icons-react'

// Institute details shown on the marketing pages (home, about, team, contact, footer).
// PLACEHOLDER: every value marked TODO is a stand-in. Replace it with real details before launch.

export const institute = {
  name: 'Gyan Setu',
  brand: 'GyanSetu Labs',
  tagline: 'Learn for Life. Prepare for Exams.',
  nameNepali: 'ज्ञान सेतु',
  email: 'info@gyansetulabs.com',
  phone: '+977 9849860159',
  address: 'Dharan, Nepal',
}

const youtube = 'https://www.youtube.com/@GyansetuLabs'

// Without an href the card shows but is not a link.
export const socials: { icon: TablerIcon; network: string; handle: string; href?: string }[] = [
  { icon: IconBrandYoutube, network: 'YouTube', handle: 'GyanSetu Labs', href: youtube },
  {
    icon: IconBrandFacebook,
    network: 'Facebook',
    handle: 'GyanSetu Labs',
    href: 'https://www.facebook.com/profile.php?id=61597589021885',
  },
  {
    icon: IconBrandInstagram,
    network: 'Instagram',
    handle: '@gyansetulabs',
    href: 'https://www.instagram.com/gyansetulabs/',
  },
  {
    icon: IconBrandTiktok,
    network: 'TikTok',
    handle: '@gyansetu.labs',
    href: 'https://www.tiktok.com/@gyansetu.labs',
  },
  {
    icon: IconBrandLinkedin,
    network: 'LinkedIn',
    handle: 'gyansetulabs',
    href: 'https://www.linkedin.com/company/gyansetulabs',
  },
]

export const nav: { href: string; label: string; external?: boolean }[] = [
  { href: '/class-10', label: 'Courses' },
  { href: '/class-10/science', label: 'Resources' },
  { href: '/posts', label: 'News' },
  { href: '/team', label: 'Our team' },
  { href: youtube, label: 'Watch on YouTube', external: true },
  { href: '/contact#follow', label: 'Follow us' },
]

export type TeamMember = { name: string; role: string; bio: string }

// TODO: real people. Names, roles and bios below are placeholders.
export const team: { group: string; members: TeamMember[] }[] = [
  {
    group: 'Leadership',
    members: [
      {
        name: 'Full name',
        role: 'Founder and director',
        bio: 'Two or three sentences: teaching background, years in the classroom, and why they started Gyan Setu.',
      },
    ],
  },
  {
    group: 'Subject teachers',
    members: [
      {
        name: 'Full name',
        role: 'Science and Technology',
        bio: 'Qualification, schools taught at, and years of SEE teaching.',
      },
      {
        name: 'Full name',
        role: 'Compulsory Mathematics',
        bio: 'Qualification, schools taught at, and years of SEE teaching.',
      },
      {
        name: 'Full name',
        role: 'English',
        bio: 'Qualification, schools taught at, and years of SEE teaching.',
      },
      {
        name: 'Full name',
        role: 'Nepali',
        bio: 'Qualification, schools taught at, and years of SEE teaching.',
      },
      {
        name: 'Full name',
        role: 'Social Studies',
        bio: 'Qualification, schools taught at, and years of SEE teaching.',
      },
    ],
  },
  {
    group: 'Content and video',
    members: [
      {
        name: 'Full name',
        role: 'Content editor',
        bio: 'Checks every page for accuracy, scope and plain English before it is published.',
      },
      { name: 'Full name', role: 'Video production', bio: 'Records and edits the video lessons.' },
    ],
  },
]
