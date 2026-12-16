import { NextResponse } from 'next/server'
import { getAdminSession } from '@/lib/admin-auth'
import { withAdminActivity } from '@/lib/admin-audit'

function csv(value: unknown): string {
  const text = value == null ? '' : String(value)
  return `"${text.replace(/"/g, '""')}"`
}

export async function GET() {
  if (!await getAdminSession()) return NextResponse.json({ ok: false, error: 'unauthorized' }, { status: 401 })
  let rows
  try {
    rows = await withAdminActivity('inquiries.exported', async (client) => {
      const result = await client.query('select * from inquiries order by received_at desc')
      return { value: result.rows, details: { recordCount: result.rowCount ?? 0 } }
    })
  } catch (error) {
    console.error('[admin-api] Inquiry export or audit logging failed', error)
    return NextResponse.json({ ok: false, error: 'export_unavailable' }, { status: 503 })
  }
  const columns = ['id', 'received_at', 'intent', 'name', 'company', 'email', 'phone', 'service', 'plan', 'billing', 'payment_method', 'locale', 'message', 'consent', 'status', 'admin_note', 'updated_at']
  const lines = [columns.join(','), ...rows.map((row) => columns.map((column) => csv(row[column])).join(','))]
  return new NextResponse(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="dir-technologies-inquiries.csv"',
      'Cache-Control': 'no-store',
    },
  })
}
