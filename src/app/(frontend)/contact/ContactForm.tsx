'use client'

import { cn } from '@/utilities/ui'
import React, { useActionState, useEffect, useRef } from 'react'

import { type ContactState, sendInquiry } from './actions'

const field =
  'mt-1.5 block w-full rounded-md border border-input bg-popover px-3.5 py-2.5 text-base text-foreground transition-[border-color,box-shadow] duration-150 placeholder:text-muted-foreground/70 focus:border-ink focus:outline-none focus:ring-3 focus:ring-ink/15 aria-[invalid=true]:border-destructive'

export function ContactForm() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendInquiry, { status: 'idle' })
  const formRef = useRef<HTMLFormElement>(null)

  // After a failed submit, move focus to the first field that needs fixing.
  useEffect(() => {
    const e = state.errors
    if (!e) return
    const first = (['name', 'contact', 'role', 'message'] as const).find((k) => e[k])
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
  }, [state])

  if (state.status === 'sent') {
    return (
      <div role="status" className="rounded-lg border border-border bg-popover p-8">
        <p className="font-display text-2xl font-extrabold text-ink">Message sent</p>
        <p className="mt-2 text-[1.0625rem] leading-relaxed text-muted-foreground">
          Thank you. We reply within two working days, by phone or email.
        </p>
      </div>
    )
  }

  const v = state.values ?? {}
  const e = state.errors ?? {}

  return (
    <form ref={formRef} action={action} noValidate className="space-y-5">
      {state.message && (
        <p role="alert" className="rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-destructive-foreground">
          {state.message}
        </p>
      )}

      <Field id="name" label="Your name" error={e.name}>
        <input id="name" name="name" autoComplete="name" defaultValue={v.name} aria-invalid={!!e.name} aria-describedby={e.name ? 'name-error' : undefined} className={field} />
      </Field>

      <Field id="contact" label="Phone or email" hint="We use this only to reply to you." error={e.contact}>
        <input
          id="contact"
          name="contact"
          autoComplete="email"
          inputMode="email"
          defaultValue={v.contact}
          aria-invalid={!!e.contact}
          aria-describedby={e.contact ? 'contact-error' : 'contact-hint'}
          className={field}
        />
      </Field>

      <fieldset>
        <legend className="font-semibold">I am a</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {[
            ['student', 'Student'],
            ['parent', 'Parent'],
            ['teacher', 'Teacher'],
            ['other', 'Other'],
          ].map(([value, label]) => (
            <label
              key={value}
              className="press cursor-pointer rounded-full border border-input bg-popover px-4 py-2 text-[0.9375rem] font-medium has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-primary-foreground has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-ink/25"
            >
              <input type="radio" name="role" value={value} defaultChecked={v.role === value} className="sr-only" />
              {label}
            </label>
          ))}
        </div>
        {e.role && <p className="mt-1.5 text-sm text-destructive-foreground">{e.role}</p>}
      </fieldset>

      <Field id="message" label="Message" error={e.message}>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={2000}
          defaultValue={v.message}
          aria-invalid={!!e.message}
          aria-describedby={e.message ? 'message-error' : undefined}
          className={cn(field, 'resize-y')}
        />
      </Field>

      {/* Honeypot for bots; hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="press rounded-md bg-ink px-6 py-3 font-semibold text-primary-foreground hover:bg-ink/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink disabled:opacity-60"
      >
        {pending ? 'Sending…' : 'Send message'}
      </button>
    </form>
  )
}

function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string
  label: string
  hint?: string
  error?: string
  children: React.ReactNode
}) {
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive-foreground">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-sm text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  )
}
