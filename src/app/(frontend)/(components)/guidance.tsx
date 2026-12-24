import React from 'react'

import { ContactForm } from '@/components/site/contact-form'
import { SectionTitle } from '@/components/site/section-title'
import { Card, CardContent } from '@/components/ui/card'

export function Guidance() {
  return (
    <section aria-labelledby="guidance-title" className="bg-muted">
      <div className="container grid items-start gap-8 py-12 sm:py-24 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-16">
        <div>
          <SectionTitle id="guidance-title">Personal guidance</SectionTitle>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">
            Ask our experts about subjects, study plans, entrance exams or careers.
          </p>
        </div>
        <Card className="shadow-none ring-border [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(10)]">
          <CardContent>
            <ContactForm />
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
