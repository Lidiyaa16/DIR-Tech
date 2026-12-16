import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { db } from '@/lib/db'

export async function GET(request: Request) {
  if (!await getAdminSession()) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  const url = new URL(request.url)
  const search = url.searchParams.get('search')?.trim()
  const status = url.searchParams.get('status')?.trim()
  const intent = url.searchParams.get('intent')?.trim()
  const conditions: string[] = []
  const values: unknown[] = []

  if (status && status !== 'all') {
    values.push(status)
    conditions.push(`status = $${values.length}`)
  }
  if (intent && intent !== 'all') {
    values.push(intent)
    conditions.push(`intent = $${values.length}`)
  }
  if (search) {
    values.push(`%${search}%`)
    const index = values.length
    conditions.push(`(name ilike $${index} or company ilike $${index} or email ilike $${index} or phone ilike $${index} or message ilike $${index})`)
  }

  const where = conditions.length ? `where ${conditions.join(' and ')}` : ''
  const result = await db.query(`select * from inquiries ${where} order by received_at desc limit 500`, values)
  return NextResponse.json({ ok: true, inquiries: result.rows })
}
