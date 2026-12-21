import type { Metadata } from 'next'

import React from 'react'

import { institute } from '@/components/site/data'
import { PageIntro } from '@/components/site/PageIntro'

import { ContactForm } from './ContactForm'

export const metadata: Metadata = {
  title: 'Contact | Gyan Setu',
  description: 'Send Gyan Setu a message, or call or visit us.',
}

export default function ContactPage() {
  return (
    <main>
      <PageIntro title="Contact us">
        <p>Ask about classes, report a mistake in our notes, or offer to teach with us. We reply within two working days.</p>
      </PageIntro>

      <div className="container grid gap-14 py-16 md:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <section aria-labelledby="form-title">
          <h2 id="form-title" className="font-display text-2xl font-extrabold text-ink md:text-3xl">
            Send a message
          </h2>
          <div className="mt-6 max-w-xl">
            <ContactForm />
          </div>
        </section>

        <aside aria-labelledby="details-title" className="lg:pt-1">
          <h2 id="details-title" className="font-display text-2xl font-extrabold text-ink md:text-3xl">
            Call or visit
          </h2>
          <dl className="mt-6 border-t border-rule">
            <Row label="Phone">
              <a className="text-ink underline-offset-4 hover:underline" href={`tel:${institute.phone.replace(/\s/g, '')}`}>
                {institute.phone}
              </a>
            </Row>
            <Row label="Email">
              <a className="text-ink underline-offset-4 hover:underline" href={`mailto:${institute.email}`}>
                {institute.email}
              </a>
            </Row>
            <Row label="Address">
              <address className="not-italic">
                {institute.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </Row>
            <Row label="Open">{institute.hours}</Row>
          </dl>
        </aside>
      </div>
    </main>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_1fr] gap-4 border-b border-rule py-4 text-[1.0625rem]">
      <dt className="font-semibold text-muted-foreground">{label}</dt>
      <dd>{children}</dd>
    </div>
  )
}
