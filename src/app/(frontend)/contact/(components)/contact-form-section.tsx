import React from 'react'

import { ContactForm } from '@/components/site/contact-form'
import { Card, CardContent, CardHeader } from '@/components/ui/card'

export function ContactFormSection() {
  return (
    <section aria-labelledby="form-title">
      <Card className="bg-muted shadow-none ring-border [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(10)]">
        <CardHeader>
          <h2
            id="form-title"
            tabIndex={-1}
            className="scroll-mt-24 font-display text-2xl leading-tight font-bold tracking-tight text-ink outline-none lg:scroll-mt-32"
          >
            Send us a message
          </h2>
        </CardHeader>
        <CardContent>
          <ContactForm />
        </CardContent>
      </Card>
    </section>
  )
}
