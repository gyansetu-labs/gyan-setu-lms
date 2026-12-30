import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTiktok,
  IconBrandYoutube,
  type TablerIcon,
} from '@tabler/icons-react'

// Institute details shown on the marketing pages (home, team, contact, footer).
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

export const youtube = 'https://www.youtube.com/@GyansetuLabs'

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
    handle: '@gyansetu_labs',
    href: 'https://www.tiktok.com/@gyansetu_labs',
  },
  {
    icon: IconBrandLinkedin,
    network: 'LinkedIn',
    handle: 'gyansetulabs',
    href: 'https://www.linkedin.com/company/gyansetulabs',
  },
]

// The class of the menus. Class 10 is the only class for now.
export const studyClass = 'class-10'

// Where "Let's study" goes.
export const studyHref = `/study-materials/${studyClass}`

// Without an href the item shows but is disabled.
export const nav: { href?: string; label: string; external?: boolean }[] = [
  { label: 'Courses' }, // Turn on again with href: '/class-10'.
  { href: '/routines', label: 'Routines' },
  { href: '/team', label: 'Our team' },
  { href: youtube, label: 'Watch on YouTube', external: true },
  { href: '/contact', label: 'Contact us' },
]
