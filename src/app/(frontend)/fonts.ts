import { Andika, Caveat, Lora, Martel, Mukta } from 'next/font/google'

const sans = Andika({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-andika',
})

const serif = Lora({
  subsets: ['latin'],
  variable: '--font-lora',
})

const hand = Caveat({
  subsets: ['latin'],
  variable: '--font-caveat',
  preload: false,
})

// Andika and Lora have no Devanagari letters, so Nepali text falls back to these.
// They are not preloaded: the browser fetches them only on pages with Nepali text.
const nepaliSans = Mukta({
  subsets: ['devanagari'],
  weight: ['400', '700'],
  variable: '--font-mukta',
  preload: false,
})

const nepaliSerif = Martel({
  subsets: ['devanagari'],
  weight: ['700'],
  variable: '--font-martel',
  preload: false,
})

export const fontVariables = [sans, serif, hand, nepaliSans, nepaliSerif]
  .map((font) => font.variable)
  .join(' ')
