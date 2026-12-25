import { IconArrowNarrowDownDashed } from '@tabler/icons-react'
import React from 'react'

import contactAdvisor from '@/assets/illustrations/contact-advisor.svg'
import { PageHero } from '@/components/site/page-hero'
import { Button } from '@/components/ui/button'

export function ContactHero() {
  return (
    <PageHero
      title="Contact us"
      description="Ask us about a course, a lesson or your exam. Students, parents and schools are all welcome."
      illustration={contactAdvisor}
      alt="A father and his daughter talking to an advisor"
    >
      <Button asChild size="lg" className="mt-6 h-12 px-6 text-base font-bold">
        <a href="#form-title">
          Send us a message
          <IconArrowNarrowDownDashed
            aria-hidden
            data-icon="inline-end"
            className="size-5 transition-transform duration-200 group-hover/button:translate-y-0.5"
          />
        </a>
      </Button>
    </PageHero>
  )
}
