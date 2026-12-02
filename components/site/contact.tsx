'use client'

import { useEffect, useState } from 'react'
import { Check, ChevronDown, Copy, Globe, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useLanguage } from '@/components/language-provider'
import { Reveal, SectionHeading } from '@/components/reveal'
import { CONTACT } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const fieldClass = 'h-12 rounded-xl border-input bg-transparent px-4 text-base md:text-sm dark:bg-input/30'

const CANONICAL_SERVICE_INDEX: Record<string, number> = {
  'IT Consulting': 0,
  'Web Development': 1,
  'Software Development': 2,
  'Mela ERP': 3,
}

export function Contact() {
  const { t } = useLanguage()
  const c = t.contact
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle')
  const [selectedService, setSelectedService] = useState('')
  const [errors, setErrors] = useState<{ name?: boolean; phone?: boolean; message?: boolean }>({})
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail
      if (!detail) return
      if (c.form.services.includes(detail)) {
        setSelectedService(detail)
        return
      }
      const idx = CANONICAL_SERVICE_INDEX[detail]
      if (idx !== undefined && c.form.services[idx]) {
        setSelectedService(c.form.services[idx])
      }
    }

    window.addEventListener('dir:select-service', onSelectService)
    return () => window.removeEventListener('dir:select-service', onSelectService)
  }, [c.form.services])

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const message = String(data.get('message') ?? '').trim()

    const nextErrors = {
      name: !name,
      phone: !phone,
      message: !message,
    }
    setErrors(nextErrors)

    if (nextErrors.name || nextErrors.phone || nextErrors.message) {
      setStatus('error')
      return
    }

    const email = String(data.get('email') ?? '').trim()
    const service = String(data.get('service') ?? '').trim()
    const subject = `Website inquiry${service ? `: ${service}` : ''} - ${name}`
    const body = [`Name: ${name}`, `Email: ${email}`, `Phone: ${phone}`, `Service: ${service}`, '', message].join('\n')
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('sent')
  }

  async function copyValue(key: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000)
    } catch {
      // Clipboard unavailable in restricted contexts
    }
  }

  const details = [
    { key: 'phone', icon: Phone, label: c.details.phone, value: CONTACT.phone, href: CONTACT.phoneHref, copyable: true },
    { key: 'email', icon: Mail, label: c.details.email, value: CONTACT.email, href: `mailto:${CONTACT.email}`, copyable: true },
    { key: 'location', icon: MapPin, label: c.details.location, value: c.details.locationValue, copyable: false },
    { key: 'website', icon: Globe, label: c.details.website, value: CONTACT.website, href: CONTACT.websiteHref, copyable: false },
  ]

  return (
    <section id="contact" className="scroll-mt-20 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <SectionHeading eyebrow={c.eyebrow} title={c.title} sub={c.sub} />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label={c.form.name}>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    aria-invalid={errors.name || undefined}
                    onChange={() => errors.name && setErrors((prev) => ({ ...prev, name: false }))}
                    className={fieldClass}
                  />
                </Field>
                <Field id="email" label={c.form.email}>
                  <Input id="email" name="email" type="email" autoComplete="email" className={fieldClass} />
                </Field>
                <Field id="phone" label={c.form.phone}>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    aria-invalid={errors.phone || undefined}
                    onChange={() => errors.phone && setErrors((prev) => ({ ...prev, phone: false }))}
                    placeholder="+251"
                    className={fieldClass}
                  />
                </Field>
                <Field id="service" label={c.form.service}>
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
                        <option key={s} value={s} className="bg-popover text-popover-foreground">
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </div>
                </Field>
                <Field id="message" label={c.form.message} className="sm:col-span-2">
                  <Textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    aria-invalid={errors.message || undefined}
                    onChange={() => errors.message && setErrors((prev) => ({ ...prev, message: false }))}
                    placeholder={c.form.messagePlaceholder}
                    className="min-h-32 rounded-xl border-input bg-transparent px-4 py-3 text-base md:text-sm dark:bg-input/30"
                  />
                </Field>
              </div>

              <div aria-live="polite" className="mt-4 min-h-5 text-sm">
                {status === 'error' && <p className="font-medium text-destructive">{c.form.required}</p>}
                {status === 'sent' && <p className="font-medium text-primary">{c.form.success}</p>}
              </div>

              <button
                type="submit"
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary/90 sm:w-auto"
              >
                <Send className="size-4" aria-hidden="true" />
                {c.form.submit}
              </button>
            </form>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-5 lg:col-span-2">
            <ul className="flex flex-col gap-3.5 rounded-3xl border border-border/80 bg-lavender/80 p-6">
              {details.map(({ key, icon: Icon, label, value, href, copyable }) => (
                <li key={key} className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-card text-primary shadow-xs">
                      <Icon className="size-5" aria-hidden="true" />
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
                        'inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors',
                        copiedKey === key
                          ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                          : 'border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-primary',
                      )}
                    >
                      {copiedKey === key ? (
                        <>
                          <Check className="size-3" aria-hidden="true" />
                          {c.details.copied}
                        </>
                      ) : (
                        <>
                          <Copy className="size-3" aria-hidden="true" />
                          {c.details.copy}
                        </>
                      )}
                    </button>
                  )}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1E8E4E] text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                {c.whatsapp}
              </a>
              <a
                href={CONTACT.telegramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1B7FB8] text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95"
              >
                <Send className="size-4" aria-hidden="true" />
                {c.telegram}
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
              <iframe
                title={c.mapTitle}
                src="https://www.openstreetmap.org/export/embed.html?bbox=38.70%2C8.96%2C38.83%2C9.06&layer=mapnik&marker=9.0108%2C38.7613"
                className="h-56 w-full dark:brightness-95 dark:contrast-90 dark:hue-rotate-180 dark:invert-[0.9]"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Field({ id, label, children, className }: { id: string; label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-2 block text-sm font-medium text-foreground">
        {label}
      </Label>
      {children}
    </div>
  )
}
