'use client'

import React, { useActionState, useEffect, useRef } from 'react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'

import { type ContactState, sendInquiry } from './actions'

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendInquiry, {
    status: 'idle',
  })
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
  }, [state])

  if (state.status === 'sent') {
    return (
      <Alert role="status">
        <AlertTitle>Message sent</AlertTitle>
        <AlertDescription>
          Thank you. We reply within two working days, by phone or email.
        </AlertDescription>
      </Alert>
    )
  }

  const values = state.values ?? {}
  const errors = state.errors ?? {}

  return (
    <form ref={formRef} action={action} noValidate>
      <FieldGroup>
        {state.message && (
          <Alert variant="destructive">
            <AlertDescription>{state.message}</AlertDescription>
          </Alert>
        )}

        <Field data-invalid={!!errors.name}>
          <FieldLabel htmlFor="name">Your name</FieldLabel>
          <Input
            id="name"
            name="name"
            autoComplete="name"
            defaultValue={values.name}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'name-error' : undefined}
          />
          <FieldError id="name-error">{errors.name}</FieldError>
        </Field>

        <Field data-invalid={!!errors.contact}>
          <FieldLabel htmlFor="contact">Phone or email</FieldLabel>
          <Input
            id="contact"
            name="contact"
            autoComplete="email"
            inputMode="email"
            defaultValue={values.contact}
            aria-invalid={!!errors.contact}
            aria-describedby={errors.contact ? 'contact-error' : 'contact-hint'}
          />
          {errors.contact ? (
            <FieldError id="contact-error">{errors.contact}</FieldError>
          ) : (
            <FieldDescription id="contact-hint">We use this only to reply to you.</FieldDescription>
          )}
        </Field>

        <FieldSet className="gap-2">
          <FieldLegend id="role-label" variant="label" className="mb-0">
            I am a
          </FieldLegend>
          <RadioGroup
            key={values.role}
            name="role"
            defaultValue={values.role}
            aria-labelledby="role-label"
            aria-describedby={errors.role ? 'role-error' : undefined}
            className="grid-cols-2 gap-2 sm:grid-cols-4"
          >
            {['student', 'parent', 'teacher', 'other'].map((role) => (
              <FieldLabel
                key={role}
                htmlFor={role}
                className="min-h-11 w-full cursor-pointer justify-center rounded-full border px-2 capitalize has-data-checked:border-primary has-data-checked:bg-primary/5 has-focus-visible:ring-2 has-focus-visible:ring-ring"
              >
                <RadioGroupItem
                  id={role}
                  value={role}
                  aria-invalid={!!errors.role}
                  className="after:hidden"
                />
                {role}
              </FieldLabel>
            ))}
          </RadioGroup>
          <FieldError id="role-error">{errors.role}</FieldError>
        </FieldSet>

        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor="message">Message</FieldLabel>
          <Textarea
            id="message"
            name="message"
            rows={6}
            maxLength={2000}
            defaultValue={values.message}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className="min-h-32 resize-y"
          />
          <FieldError id="message-error">{errors.message}</FieldError>
        </Field>

        {/* Honeypot for bots; hidden from people and screen readers. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <FieldLabel htmlFor="website">Website</FieldLabel>
          <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <Button type="submit" size="lg" className="self-start" disabled={pending}>
          {pending ? 'Sending…' : 'Send message'}
        </Button>
      </FieldGroup>
    </form>
  )
}
