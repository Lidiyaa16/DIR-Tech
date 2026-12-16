import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import {
  AdminActivityResourceNotFoundError,
  withAdminActivity,
} from '@/lib/admin-audit'

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!await getAdminSession()) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  const { id } = await context.params
  let body: { status?: string; adminNote?: string }
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, error: 'invalid_json' }, { status: 400 })
  }
  if (body.status && !['new', 'contacted', 'qualified', 'closed'].includes(body.status)) {
    return NextResponse.json({ ok: false, error: 'invalid_status' }, { status: 400 })
  }
  if (typeof body.adminNote !== 'undefined' && typeof body.adminNote !== 'string') {
    return NextResponse.json({ ok: false, error: 'invalid_note' }, { status: 400 })
  }
  const fields: string[] = []
  const values: unknown[] = []
  if (body.status) {
    values.push(body.status)
    fields.push(`status = $${values.length}`)
  }
  if (typeof body.adminNote === 'string') {
    values.push(body.adminNote)
    fields.push(`admin_note = $${values.length}`)
  }
  if (!fields.length) return NextResponse.json({ ok: false, error: 'nothing_to_update' }, { status: 400 })
  values.push(id)
  try {
    const inquiry = await withAdminActivity('inquiry.updated', async (client) => {
      const result = await client.query(
        `update inquiries set ${fields.join(', ')}, updated_at = now() where id = $${values.length} returning *`,
        values,
      )
      if (!result.rows.length) throw new AdminActivityResourceNotFoundError()
      return {
        value: result.rows[0],
        inquiryId: id,
        details: {
          statusUpdated: Boolean(body.status),
          noteUpdated: typeof body.adminNote === 'string',
          ...(body.status ? { status: body.status } : {}),
        },
      }
    })
    return NextResponse.json({ ok: true, inquiry })
  } catch (error) {
    if (error instanceof AdminActivityResourceNotFoundError) {
      return NextResponse.json({ ok: false, error: 'not_found' }, { status: 404 })
    }
    console.error('[admin-api] Inquiry update or audit logging failed', error)
    return NextResponse.json({ ok: false, error: 'update_unavailable' }, { status: 503 })
  }
}

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  if (!await getAdminSession()) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  const { id } = await context.params
  try {
    await withAdminActivity('inquiry.deleted', async (client) => {
      const result = await client.query('delete from inquiries where id = $1', [id])
      if (!result.rowCount) throw new AdminActivityResourceNotFoundError()
      return { value: undefined, inquiryId: id }
    })
    return NextResponse.json({ ok: true })
  } catch (error) {
    if (error instanceof AdminActivityResourceNotFoundError) {
      return NextResponse.json({ ok: false, error: 'not_found' }, { status: 404 })
    }
    console.error('[admin-api] Inquiry deletion or audit logging failed', error)
    return NextResponse.json({ ok: false, error: 'delete_unavailable' }, { status: 503 })
  }
}
