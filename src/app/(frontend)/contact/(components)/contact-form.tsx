'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import {
  IconDots,
  IconPhone,
  IconSchool,
  IconSend,
  IconUser,
  IconUsersGroup,
} from '@tabler/icons-react'
import React, { useEffect } from 'react'
import { useController, useForm } from 'react-hook-form'
import { toast } from 'sonner'

import { Alert, AlertDescription } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Spinner } from '@/components/ui/spinner'
import { Textarea } from '@/components/ui/textarea'
import { sendInquiry } from '@/server/modules/inquiries/action'
import { inquiryRoles, type InquiryRole } from '@/shared/lib/inquiry-roles'
import { cn } from '@/shared/lib/ui'
import { track } from '@/shared/lib-dom/analytics'
import { type Inquiry, type InquiryInput, inquirySchema } from '@/shared/validation/inquiry-schema'

const roleIcons: Record<InquiryRole, typeof IconUser> = {
  student: IconSchool,
  parent: IconUsersGroup,
  other: IconDots,
}

export function ContactForm() {
  const {
    control,
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<InquiryInput, unknown, Inquiry>({
    resolver: zodResolver(inquirySchema),
    defaultValues: { name: '', contact: '', message: '', website: '' },
  })

  // Registered before the other fields so that it is the first to get focus when it has an error.
  const { field: role } = useController({ control, name: 'role' })

  // Reset once the submit has finished, so the empty form counts as not submitted yet.
  useEffect(() => {
    if (isSubmitSuccessful) reset()
  }, [isSubmitSuccessful, reset])

  const onSubmit = handleSubmit(
    async (inquiry) => {
      const { success } = await sendInquiry(inquiry).catch(() => ({ success: false }))
      if (!success) {
        track('inquiry_error')
        setError('root', {
          message: 'Your message was not sent. Try again, or email or call us instead.',
        })
        return
      }
      if (!inquiry.website) track('generate_lead', { form_name: 'contact' })
      toast.success('Message sent', { description: 'Thank you. One of our experts will reply.' })
    },
    () => track('inquiry_invalid'),
  )

  return (
    // POST keeps the details out of the address bar if someone submits before the page is ready.
    <form method="post" onSubmit={onSubmit} noValidate>
      <FieldGroup>
        {errors.root && (
          <Alert variant="destructive" className="animate-in duration-200 fade-in">
            <AlertDescription>{errors.root.message}</AlertDescription>
          </Alert>
        )}

        <FieldSet className="gap-2">
          <FieldLegend
            id="role-label"
            variant="label"
            className="mb-2 data-[variant=label]:text-base"
          >
            I am a
          </FieldLegend>
          <RadioGroup
            name={role.name}
            value={role.value ?? ''}
            // Radix reports an empty value when the form resets. Nobody picked it, so skip it.
            onValueChange={(value) => value && role.onChange(value)}
            onBlur={role.onBlur}
            aria-labelledby="role-label"
            aria-describedby={errors.role ? 'role-error' : undefined}
            className="grid-cols-3 gap-3"
          >
            {inquiryRoles.map(({ value, label }, index) => {
              const Icon = roleIcons[value]
              return (
                <FieldLabel
                  key={value}
                  htmlFor={value}
                  className="relative min-h-22 w-full cursor-pointer flex-col justify-center gap-1 rounded-2xl border bg-background text-base transition-colors hover:border-primary has-focus-visible:ring-3 has-focus-visible:ring-ring/30 has-aria-invalid:border-destructive has-data-checked:border-primary has-data-checked:bg-primary has-data-checked:text-primary-foreground"
                >
                  <Icon
                    aria-hidden
                    stroke={1.5}
                    className="size-8 text-primary transition-colors group-has-data-checked/field-label:text-primary-foreground"
                  />
                  {label}
                  <RadioGroupItem
                    ref={index === 0 ? role.ref : undefined}
                    id={value}
                    value={value}
                    aria-invalid={!!errors.role}
                    className="absolute sr-only"
                  />
                </FieldLabel>
              )
            })}
          </RadioGroup>
          <FieldError id="role-error" errors={[errors.role]} />
        </FieldSet>

        <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
          <Field data-invalid={!!errors.name}>
            <FieldLabel htmlFor="name" className="text-base">
              Your name
            </FieldLabel>
            <InputGroup className="h-12 rounded-3xl border-input bg-background">
              <InputGroupAddon className="pr-2 pl-4">
                <IconUser aria-hidden className="size-5 text-primary" />
              </InputGroupAddon>
              <InputGroupInput
                id="name"
                {...register('name')}
                autoComplete="name"
                autoCapitalize="words"
                enterKeyHint="next"
                maxLength={120}
                placeholder="Full name"
                className="h-full pr-4 md:text-base"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
            </InputGroup>
            <FieldError id="name-error" errors={[errors.name]} />
          </Field>

          <Field data-invalid={!!errors.contact}>
            <FieldLabel htmlFor="contact" className="text-base">
              Phone/Email
            </FieldLabel>
            <InputGroup className="h-12 rounded-3xl border-input bg-background">
              <InputGroupAddon className="pr-2 pl-4">
                <IconPhone aria-hidden className="size-5 text-primary" />
              </InputGroupAddon>
              <InputGroupInput
                id="contact"
                {...register('contact')}
                autoComplete="email"
                autoCapitalize="none"
                inputMode="email"
                enterKeyHint="next"
                maxLength={160}
                placeholder="98********"
                className="h-full pr-4 md:text-base"
                aria-invalid={!!errors.contact}
                aria-describedby={errors.contact ? 'contact-error' : undefined}
              />
            </InputGroup>
            <FieldError id="contact-error" errors={[errors.contact]} />
          </Field>
        </div>

        <Field data-invalid={!!errors.message}>
          <FieldLabel htmlFor="message" className="text-base">
            Your message
          </FieldLabel>
          <Textarea
            id="message"
            {...register('message')}
            rows={6}
            placeholder="Write your question here"
            maxLength={2000}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className="min-h-36 resize-y border-input bg-background px-4 md:text-base"
          />
          <FieldError id="message-error" errors={[errors.message]} />
        </Field>

        {/* Honeypot for bots; hidden from people and screen readers. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <FieldLabel htmlFor="website">Website</FieldLabel>
          <Input id="website" {...register('website')} tabIndex={-1} autoComplete="off" />
        </div>

        <Button
          type="submit"
          size="lg"
          className="relative h-12 w-full px-6 text-base font-bold sm:w-auto sm:self-start"
          disabled={isSubmitting}
        >
          {/* The hidden label keeps the button the same width while the spinner shows. */}
          <span className={cn('inline-flex items-center gap-1.5', isSubmitting && 'invisible')}>
            Send message
            <IconSend
              aria-hidden
              data-icon="inline-end"
              className="size-5 transition-transform duration-200 group-hover/button:translate-x-0.5"
            />
          </span>
          {isSubmitting && (
            <Spinner aria-label="Sending" className="absolute inset-0 m-auto size-5" />
          )}
        </Button>
      </FieldGroup>
    </form>
  )
}
