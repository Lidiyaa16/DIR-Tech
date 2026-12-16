import { NextResponse } from 'next/server'
import { ADMIN_SESSION_COOKIE, createAdminSession, verifyAdminPassword } from '@/lib/admin-auth'
import { withAdminActivity } from '@/lib/admin-audit'

export async function POST(request: Request) {
  let body: { username?: string; password?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }
  const configuredUsername = process.env.ADMIN_USERNAME?.trim()
  const credentialsValid = Boolean(configuredUsername)
    && body.username?.trim() === configuredUsername
    && verifyAdminPassword(body.password ?? '')
  if (!credentialsValid) {
    try {
      await withAdminActivity('auth.login_failed', async () => ({
        value: undefined,
        details: { reason: 'invalid_credentials' },
      }))
    } catch (error) {
      console.error('[admin-auth] Failed login attempt could not be audited', error)
      return NextResponse.json({ ok: false, error: 'audit_unavailable' }, { status: 503 })
    }
    return NextResponse.json({ ok: false, error: 'invalid_credentials' }, { status: 401 })
  }
  const session = createAdminSession('admin')
  try {
    await withAdminActivity('auth.login', async () => ({ value: undefined }))
  } catch (error) {
    console.error('[admin-auth] Successful login could not be audited', error)
    return NextResponse.json({ ok: false, error: 'audit_unavailable' }, { status: 503 })
  }
  const response = NextResponse.json({ ok: true })
  response.cookies.set(ADMIN_SESSION_COOKIE, session, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: 8 * 60 * 60,
  })
  return response
}
