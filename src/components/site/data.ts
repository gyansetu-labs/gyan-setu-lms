// Institute details shown on the marketing pages (home, about, team, contact, footer).
// PLACEHOLDER: every value marked TODO is a stand-in. Replace it with real details before launch.

export const institute = {
  name: 'Gyan Setu',
  nameNepali: 'ज्ञान सेतु',
  // TODO: real contact details.
  email: 'info@gyansetu.example',
  phone: '+977 98XXXXXXXX',
  address: ['Street address', 'City, Nepal'],
  hours: 'Sunday to Friday, 7:00 to 18:00',
}

export const nav = [
  { href: '/class-10', label: 'Class 10' },
  { href: '/about', label: 'About' },
  { href: '/team', label: 'Team' },
  { href: '/contact', label: 'Contact' },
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
      { name: 'Full name', role: 'Science and Technology', bio: 'Qualification, schools taught at, and years of SEE teaching.' },
      { name: 'Full name', role: 'Compulsory Mathematics', bio: 'Qualification, schools taught at, and years of SEE teaching.' },
      { name: 'Full name', role: 'English', bio: 'Qualification, schools taught at, and years of SEE teaching.' },
      { name: 'Full name', role: 'Nepali', bio: 'Qualification, schools taught at, and years of SEE teaching.' },
      { name: 'Full name', role: 'Social Studies', bio: 'Qualification, schools taught at, and years of SEE teaching.' },
    ],
  },
  {
    group: 'Content and video',
    members: [
      { name: 'Full name', role: 'Content editor', bio: 'Checks every page for accuracy, scope and plain English before it is published.' },
      { name: 'Full name', role: 'Video production', bio: 'Records and edits the video lessons.' },
    ],
  },
]
