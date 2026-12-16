import { NextResponse } from 'next/server'
import { ADMIN_SESSION_COOKIE, getAdminSession } from '@/lib/admin-auth'
import { withAdminActivity } from '@/lib/admin-audit'

export async function POST() {
  const session = await getAdminSession()
  let auditFailed = false
  if (session) {
    try {
      await withAdminActivity('auth.logout', async () => ({ value: undefined }))
    } catch (error) {
      console.error('[admin-auth] Logout could not be audited', error)
      auditFailed = true
    }
  }
  const response = NextResponse.json(
    auditFailed ? { ok: false, error: 'audit_unavailable' } : { ok: true },
    { status: auditFailed ? 503 : 200 },
  )
  response.cookies.delete({ name: ADMIN_SESSION_COOKIE, path: '/' })
  return response
}
