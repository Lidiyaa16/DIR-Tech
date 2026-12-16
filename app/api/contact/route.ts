import { NextResponse } from 'next/server'
import { validateContactPayload, type ContactPayload } from '@/lib/contact-validation'
import { CONTACT } from '@/lib/site-config'
import { db } from '@/lib/db'

const RATE_WINDOW_MS = 10 * 60 * 1000
const MAX_REQUESTS_PER_WINDOW = 6
const ipHits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS)
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, recent)
    return true
  }
  recent.push(now)
  ipHits.set(ip, recent)
  if (ipHits.size > 500) {
    for (const [key, timestamps] of ipHits) {
      if (timestamps.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        ipHits.delete(key)
      }
    }
  }
  return false
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0]?.trim() || 'unknown'
  return request.headers.get('x-real-ip')?.trim() || 'local'
}

export async function POST(request: Request) {
  let body: ContactPayload
  try {
    body = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }

  // Honeypot trap: silently accept spam bots without delivering
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, id: 'accepted' })
  }

  const ip = getClientIp(request)
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })
  }

  const validation = validateContactPayload(body)
  if (!validation.valid) {
    return NextResponse.json({ ok: false, error: 'validation_failed', errors: validation.errors }, { status: 400 })
  }

  const lead = {
    id: crypto.randomUUID(),
    receivedAt: new Date().toISOString(),
    ...validation.data,
  }

  const deliveries: string[] = []
  const deliveryErrors: string[] = []

  try {
    await db.query(
      `insert into inquiries (
        id, received_at, intent, name, company, email, phone, service, plan,
        billing, payment_method, locale, message, consent
      ) values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [
        lead.id,
        lead.receivedAt,
        lead.intent,
        lead.name,
        lead.company || null,
        lead.email || null,
        lead.phone || null,
        lead.service || null,
        lead.plan || null,
        lead.billing || null,
        lead.paymentMethod || null,
        lead.locale,
        lead.message,
        lead.consent,
      ],
    )
    deliveries.push('database')
  } catch (error) {
    console.error('[contact-api] Inquiry storage failed', error)
    return NextResponse.json({ ok: false, error: 'storage_unavailable' }, { status: 503 })
  }

  // Resend transactional email API
  const resendKey = process.env.RESEND_API_KEY?.trim()
  if (resendKey) {
    const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim()
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || CONTACT.email
    if (!fromEmail || !toEmail) {
      deliveryErrors.push('resend:sender_or_recipient_not_configured')
    } else try {
      const subject = `[${lead.intent.toUpperCase()} REQUEST] ${lead.name}${lead.service ? ` — ${lead.service}` : ''}`
      const textBody = [
        `Inquiry ID: ${lead.id}`,
        `Received: ${lead.receivedAt}`,
        `Intent: ${lead.intent}`,
        `Language: ${lead.locale}`,
        `Name: ${lead.name}`,
        lead.company ? `Company: ${lead.company}` : null,
        lead.phone ? `Phone: ${lead.phone}` : null,
        lead.email ? `Email: ${lead.email}` : null,
        lead.service ? `Service: ${lead.service}` : null,
        lead.plan ? `Plan: ${lead.plan} (${lead.billing || 'monthly'})` : null,
        lead.paymentMethod ? `Preferred payment: ${lead.paymentMethod}` : null,
        '',
        lead.message,
      ]
        .filter(Boolean)
        .join('\n')

      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: lead.email || undefined,
          subject,
          text: textBody,
        }),
      })
      if (res.ok) {
        deliveries.push('resend')
      } else {
        deliveryErrors.push(`resend:${res.status}`)
      }
    } catch {
      deliveryErrors.push('resend:network')
    }
  }

  if (deliveries.length === 0) {
    console.error('[contact-api] No delivery channel succeeded', { deliveryErrors })
    return NextResponse.json(
      { ok: false, error: 'delivery_unavailable' },
      { status: 503 },
    )
  }

  return NextResponse.json({
    ok: true,
    id: lead.id,
    channels: deliveries,
  })
}
