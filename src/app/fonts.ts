import { Martel, Mukta } from 'next/font/google'

const body = Mukta({
  subsets: ['latin', 'devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
})

const heading = Martel({
  subsets: ['latin', 'devanagari'],
  weight: ['700', '800'],
  variable: '--font-heading',
})

export const fontVariables = `${body.variable} ${heading.variable}`
