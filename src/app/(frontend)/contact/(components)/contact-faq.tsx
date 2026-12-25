import React from 'react'

import { Reveal } from '@/components/site/reveal'
import { SectionTitle } from '@/components/site/section-title'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const questions = [
  {
    question: 'What do we do?',
    answer:
      'We connect school lessons with real life and future careers, and prepare students for their exams.',
  },
  {
    question: 'Why did we start?',
    answer:
      'Many students lose interest because they don’t see where lessons are used, and many schools can’t afford expert teachers. Our doctors, engineers and subject experts solve this through digital lessons.',
  },
  {
    question: 'How do we teach?',
    answer:
      'We explain the concept through real life, link it to future careers, then practise it for the exam.',
  },
  {
    question: 'Where can I find the lessons and notes?',
    answer:
      'Watch our video lessons on YouTube, and get the notes here on our website or on our Facebook page.',
  },
]

export function ContactFaq() {
  return (
    <section aria-labelledby="questions-title" className="bg-muted">
      <Reveal className="container py-12 sm:py-24">
        <SectionTitle id="questions-title">FAQ</SectionTitle>
        <div className="mt-6 grid gap-4 sm:mt-10 md:grid-cols-2">
          {questions.map(({ question, answer }) => (
            <Card
              key={question}
              className="gap-2 shadow-none ring-border sm:[--card-spacing:--spacing(8)]"
            >
              <CardHeader>
                <CardTitle className="font-sans text-xl leading-snug font-bold text-ink">
                  <h3>{question}</h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-base leading-relaxed text-pretty text-muted-foreground">
                {answer}
              </CardContent>
            </Card>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
