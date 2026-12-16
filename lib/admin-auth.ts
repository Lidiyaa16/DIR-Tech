import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const ADMIN_SESSION_COOKIE = 'dir_admin_session'
export type AdminSession = { username: 'admin'; role: 'admin'; expiresAt: number }

function secret(): string {
  const value = process.env.ADMIN_SESSION_SECRET?.trim()
  if (!value) throw new Error('ADMIN_SESSION_SECRET is not configured')
  return value
}

function sign(value: string): string {
  return createHmac('sha256', secret()).update(value).digest('base64url')
}

export function createAdminSession(username: string): string {
  const payload: AdminSession = { username: 'admin', role: 'admin', expiresAt: Date.now() + 8 * 60 * 60 * 1000 }
  const encoded = Buffer.from(JSON.stringify({ ...payload, username })).toString('base64url')
  return `${encoded}.${sign(encoded)}`
}

export function verifyAdminSession(token?: string): AdminSession | null {
  if (!token) return null
  const [encoded, signature] = token.split('.')
  if (!encoded || !signature) return null
  const expected = sign(encoded)
  const a = Buffer.from(signature)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as AdminSession
    return payload.role === 'admin' && payload.username === 'admin' && payload.expiresAt > Date.now() ? payload : null
  } catch {
    return null
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const store = await cookies()
  return verifyAdminSession(store.get(ADMIN_SESSION_COOKIE)?.value)
}

export function verifyAdminPassword(password: string): boolean {
  const configured = process.env.ADMIN_PASSWORD
  if (!configured) return false
  const a = Buffer.from(password)
  const b = Buffer.from(configured)
  return a.length === b.length && timingSafeEqual(a, b)
}
