'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useRef, useState } from 'react'
import { Check, ChevronDown, Clock, Copy, Globe, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'
import { trackEvent } from '@/lib/analytics'
import { validateContactPayload, type ContactFieldErrorKey, type InquiryIntent } from '@/lib/contact-validation'
import { CONTACT, localePath } from '@/lib/site-config'
import { cn } from '@/lib/utils'

const fieldClass = 'h-12 rounded-xl border-input bg-transparent px-4 text-base md:text-sm dark:bg-input/30'

function ContactFormInner() {
  const { t, locale } = useLanguage()
  const c = t.contact
  const searchParams = useSearchParams()

  const [intent, setIntent] = useState<InquiryIntent>('sales')
  const [selectedService, setSelectedService] = useState('')
  const [selectedPlan, setSelectedPlan] = useState('')
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'server_error'>('idle')
  const [errors, setErrors] = useState<Partial<Record<ContactFieldErrorKey, true>>>({})
  const [copiedKey, setCopiedKey] = useState<string | null>(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  const formRef = useRef<HTMLFormElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const phoneRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)
  const consentRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const paramIntent = searchParams.get('intent')
    const paramService = searchParams.get('service')
    const paramPlan = searchParams.get('plan')

    if (paramIntent && ['sales', 'trial', 'support', 'partners', 'subscription'].includes(paramIntent)) {
      // The form's initial intent and selection come from the current URL.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIntent(paramIntent as InquiryIntent)
    }
    if (paramService && c.form.services.some((s) => s.id === paramService)) {
      setSelectedService(paramService)
    } else if (paramPlan) {
      setSelectedService('mela')
    }
    if (paramPlan) setSelectedPlan(paramPlan)
  }, [searchParams, c.form.services])

  function focusFirstInvalid(fieldErrors: Partial<Record<ContactFieldErrorKey, true>>) {
    if (fieldErrors.name) nameRef.current?.focus()
    else if (fieldErrors.email) emailRef.current?.focus()
    else if (fieldErrors.phone) phoneRef.current?.focus()
    else if (fieldErrors.message) messageRef.current?.focus()
    else if (fieldErrors.consent) consentRef.current?.focus()
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)

    const payload = {
      intent,
      name: String(data.get('name') ?? ''),
      company: String(data.get('company') ?? ''),
      email: String(data.get('email') ?? ''),
      phone: String(data.get('phone') ?? ''),
      service: selectedService,
      plan: selectedPlan,
      message: String(data.get('message') ?? ''),
      consent: Boolean(data.get('consent')),
      website: String(data.get('website') ?? ''),
      locale,
    }

    const validation = validateContactPayload(payload)
    if (!validation.valid) {
      setErrors(validation.errors)
      setStatus('idle')
      focusFirstInvalid(validation.errors)
      trackEvent('form_error', { intent })
      return
    }

    setErrors({})
    setStatus('submitting')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const body = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        errors?: Partial<Record<ContactFieldErrorKey, true>>
      }

      if (response.ok && body.ok) {
        setStatus('sent')
        formRef.current?.reset()
        setSelectedPlan('')
        trackEvent('form_submit', { intent, service: selectedService || 'none' })
      } else if (body.errors) {
        setErrors(body.errors)
        setStatus('idle')
        focusFirstInvalid(body.errors)
      } else {
        setStatus('server_error')
      }
    } catch {
      setStatus('server_error')
    }
  }

  async function copyValue(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000)
    } catch {
      // Clipboard unavailable
    }
  }

  const details = [
    { key: 'phone', icon: Phone, label: c.details.phone, value: CONTACT.phone, href: CONTACT.phoneHref, copyable: true },
    ...(CONTACT.email
      ? [{ key: 'email', icon: Mail, label: c.details.email, value: CONTACT.email, href: `mailto:${CONTACT.email}`, copyable: true }]
      : []),
    ...((locale === 'am' ? CONTACT.addressAm : CONTACT.addressEn)
      ? [{
          key: 'location',
          icon: MapPin,
          label: c.details.location,
          value: locale === 'am' ? CONTACT.addressAm : CONTACT.addressEn,
          copyable: false,
        }]
      : []),
    ...((locale === 'am' ? CONTACT.officeHoursAm : CONTACT.officeHoursEn)
      ? [{
          key: 'hours',
          icon: Clock,
          label: c.details.hours,
          value: locale === 'am' ? CONTACT.officeHoursAm : CONTACT.officeHoursEn,
          copyable: false,
        }]
      : []),
    ...(CONTACT.companyDomain
      ? [{
          key: 'companySite',
          icon: Globe,
          label: c.details.companySite,
          value: CONTACT.companyDomain,
          href: CONTACT.companyWebsiteHref,
          copyable: false,
        }]
      : []),
    {
      key: 'productSite',
      icon: Globe,
      label: c.details.productSite,
      value: CONTACT.productDomain,
      href: CONTACT.productWebsiteHref,
      copyable: false,
    },
  ]

  const mapCoords = CONTACT.mapCoords
  const mapBbox = mapCoords
    ? `${mapCoords.lng - 0.02},${mapCoords.lat - 0.015},${mapCoords.lng + 0.02},${mapCoords.lat + 0.015}`
    : ''
  const osmEmbedUrl = mapCoords
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(mapBbox)}&layer=mapnik&marker=${mapCoords.lat}%2C${mapCoords.lng}`
    : ''
  const osmDirectUrl = mapCoords
    ? `https://www.openstreetmap.org/?mlat=${mapCoords.lat}&mlon=${mapCoords.lng}#map=14/${mapCoords.lat}/${mapCoords.lng}`
    : ''

  return (
    <section id="contact" className="scroll-mt-20 bg-background py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} sub={c.sub} />

        <div className="mt-12 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8"
            >
              {/* Inquiry routing selector */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2" role="group" aria-label={c.eyebrow}>
                  {c.routes.map((route) => {
                    const active = intent === route.id || (route.id === 'trial' && intent === 'subscription')
                    return (
                      <button
                        key={route.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setIntent(route.id as InquiryIntent)
                          if ((route.id === 'trial' || route.id === 'sales') && !selectedService) {
                            setSelectedService('mela')
                          }
                        }}
                        className={cn(
                          'rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
                          active
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border bg-lavender/60 text-foreground/85 hover:border-primary/40 hover:text-primary',
                        )}
                      >
                        {route.label}
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Honeypot anti-spam field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label={c.form.name} error={errors.name ? c.form.errors.name : undefined}>
                  <Input
                    ref={nameRef}
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    aria-invalid={errors.name || undefined}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                    onChange={() => errors.name && setErrors((prev) => ({ ...prev, name: undefined }))}
                    className={fieldClass}
                  />
                </Field>

                <Field id="company" label={c.form.company}>
                  <Input id="company" name="company" autoComplete="organization" className={fieldClass} />
                </Field>

                <Field id="phone" label={c.form.phone} error={errors.phone ? c.form.errors.phone : undefined}>
                  <Input
                    ref={phoneRef}
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    aria-invalid={errors.phone || undefined}
                    aria-describedby={errors.phone ? 'phone-error' : undefined}
                    onChange={() => errors.phone && setErrors((prev) => ({ ...prev, phone: undefined }))}
                    placeholder="+251 911 530 217"
                    className={fieldClass}
                  />
                </Field>

                <Field id="email" label={c.form.email} error={errors.email ? c.form.errors.email : undefined}>
                  <Input
                    ref={emailRef}
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={errors.email || undefined}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    onChange={() => errors.email && setErrors((prev) => ({ ...prev, email: undefined }))}
                    className={fieldClass}
                  />
                </Field>

                <Field id="service" label={c.form.service} className="sm:col-span-2">
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className={cn(
                        'h-12 w-full appearance-none rounded-xl border border-input bg-transparent py-1 pr-10 pl-4 text-base transition-colors outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 md:text-sm dark:bg-input/30',
                        selectedService ? 'text-foreground' : 'text-muted-foreground',
                      )}
                    >
                      <option value="" disabled className="bg-popover text-popover-foreground">
                        {c.form.servicePlaceholder}
                      </option>
                      {c.form.services.map((s) => (
                        <option key={s.id} value={s.id} className="bg-popover text-popover-foreground">
                          {s.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </div>
                </Field>

                {selectedPlan && (
                  <div className="sm:col-span-2 rounded-2xl border border-primary/20 bg-lavender/65 px-4 py-3 text-xs font-medium text-foreground">
                    {locale === 'am' ? 'የተጠየቀ የጥቅል አማራጭ፡' : 'Plan option to discuss:'}{' '}
                    <span className="font-bold uppercase text-primary">{selectedPlan}</span>
                  </div>
                )}

                <Field
                  id="message"
                  label={c.form.message}
                  error={errors.message ? c.form.errors.message : undefined}
                  className="sm:col-span-2"
                >
                  <Textarea
                    ref={messageRef}
                    id="message"
                    name="message"
                    required
                    rows={5}
                    aria-invalid={errors.message || undefined}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    onChange={() => errors.message && setErrors((prev) => ({ ...prev, message: undefined }))}
                    placeholder={c.form.messagePlaceholder}
                    className="min-h-32 rounded-xl border-input bg-transparent px-4 py-3 text-base md:text-sm dark:bg-input/30"
                  />
                </Field>

                <div className="sm:col-span-2">
                  <label className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground">
                    <input
                      ref={consentRef}
                      type="checkbox"
                      name="consent"
                      aria-invalid={errors.consent || undefined}
                      aria-describedby={errors.consent ? 'consent-error' : undefined}
                      onChange={() => errors.consent && setErrors((prev) => ({ ...prev, consent: undefined }))}
                      className="mt-0.5 size-4 shrink-0 rounded border-input accent-primary"
                    />
                    <span>
                      {c.form.consent}{' '}
                      <Link href={localePath(locale, '/privacy')} className="font-semibold text-primary underline">
                        {t.footer.privacy}
                      </Link>
                      .
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="consent-error" className="mt-1.5 text-xs font-medium text-destructive">
                      {c.form.errors.consent}
                    </p>
                  )}
                </div>
              </div>

              <div aria-live="polite" className="mt-4 min-h-5 text-sm">
                {status === 'sent' && (
                  <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 font-medium text-emerald-800 dark:text-emerald-300">
                    {c.form.success}
                  </p>
                )}
                {status === 'server_error' && (
                  <p className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 font-medium text-destructive">
                    {c.form.errors.server}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
                >
                  <Send className="size-4" aria-hidden="true" />
                  {status === 'submitting' ? c.form.submitting : c.form.submit}
                </button>
                <p className="text-xs text-muted-foreground">{c.form.fallbackNotice}</p>
              </div>
            </form>
          </Reveal>

          <Reveal delay={100} className="flex flex-col gap-5 lg:col-span-2">
            <ul className="flex flex-col gap-3.5 rounded-3xl border border-border/80 bg-lavender/70 p-6">
              {details.map(({ key, icon: Icon, label, value, href, copyable }) => (
                <li key={key} className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-card text-primary shadow-xs">
                      <Icon className="size-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-medium text-muted-foreground">{label}</span>
                      {href ? (
                        <a
                          href={href}
                          target={href.startsWith('http') ? '_blank' : undefined}
                          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="block break-all text-sm font-semibold text-foreground transition-colors hover:text-primary"
                        >
                          {value}
                        </a>
                      ) : (
                        <span className="block text-sm font-semibold text-foreground">{value}</span>
                      )}
                    </span>
                  </div>

                  {copyable && (
                    <button
                      type="button"
                      onClick={() => copyValue(key, value)}
                      aria-label={`${c.details.copy} ${label}`}
                      className={cn(
                        'inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-colors',
                        copiedKey === key
                          ? 'border-emerald-600/40 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300'
                          : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary',
                      )}
                    >
                      {copiedKey === key ? (
                        <>
                          <Check className="size-3.5" aria-hidden="true" />
                          {c.details.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="size-3.5" aria-hidden="true" />
                          {c.details.copy}
                        </>
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>

            <div className={cn('grid gap-3', CONTACT.telegramHref ? 'grid-cols-2' : 'grid-cols-1')}>
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'contact_card' })}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#146c3a] text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#10582f]"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {c.whatsapp}
              </a>
              {CONTACT.telegramHref && (
                <a
                  href={CONTACT.telegramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('telegram_click', { location: 'contact_card' })}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#136696] text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#0f537a]"
                >
                  <Send className="size-4" aria-hidden="true" />
                  {c.telegram}
                </a>
              )}
            </div>

            {mapCoords && (
              <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
                {mapLoaded ? (
                  <iframe
                    title={c.mapTitle}
                    src={osmEmbedUrl}
                    sandbox="allow-scripts allow-same-origin"
                    referrerPolicy="no-referrer"
                    className="h-56 w-full dark:brightness-95 dark:contrast-90 dark:hue-rotate-180 dark:invert-[0.9]"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center gap-3 bg-lavender/45 p-6 text-center">
                    <MapPin className="size-7 text-primary" aria-hidden="true" />
                    <p className="text-sm font-semibold text-foreground">
                      {(locale === 'am' ? CONTACT.addressAm : CONTACT.addressEn) || c.details.location}
                    </p>
                    <p className="max-w-xs text-xs text-muted-foreground">{c.mapPrivacyNote}</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setMapLoaded(true)
                          trackEvent('map_load')
                        }}
                        className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                      >
                        {c.mapLoadLabel}
                      </button>
                      <a
                        href={osmDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary"
                      >
                        {c.mapExternalLink}
                      </a>
                    </div>
                  </div>
                )}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-sm text-muted-foreground">Loading...</div>}>
      <ContactFormInner />
    </Suspense>
  )
}

function Field({
  id,
  label,
  error,
  children,
  className,
}: {
  id: string
  label: string
  error?: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </Label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-destructive">
          {error}
        </p>
      )}
    </div>
  )
}
