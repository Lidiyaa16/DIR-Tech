import type { PoolClient } from 'pg'
import { db } from '@/lib/db'

export type AdminActivityAction =
  | 'auth.login'
  | 'auth.login_failed'
  | 'auth.logout'
  | 'inquiry.updated'
  | 'inquiry.deleted'
  | 'inquiries.exported'

type AdminActivityDetails = Record<string, string | number | boolean>

export class AdminActivityResourceNotFoundError extends Error {
  constructor() {
    super('Admin activity resource not found')
    this.name = 'AdminActivityResourceNotFoundError'
  }
}

export async function withAdminActivity<T>(
  action: AdminActivityAction,
  operation: (client: PoolClient) => Promise<{
    value: T
    inquiryId?: string
    details?: AdminActivityDetails
  }>,
): Promise<T> {
  const client = await db.connect()
  try {
    await client.query('begin')
    const outcome = await operation(client)
    await client.query(
      'insert into admin_activity_log (actor, action, inquiry_id, details) values ($1, $2, $3, $4)',
      ['admin', action, outcome.inquiryId ?? null, JSON.stringify(outcome.details ?? {})],
    )
    await client.query('commit')
    return outcome.value
  } catch (error) {
    try {
      await client.query('rollback')
    } catch (rollbackError) {
      console.error('[admin-audit] Transaction rollback failed', rollbackError)
    }
    throw error
  } finally {
    client.release()
  }
}
