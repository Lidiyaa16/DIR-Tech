'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'

type Inquiry = {
  id: string
  received_at: string
  intent: string
  name: string
  company: string | null
  email: string | null
  phone: string | null
  service: string | null
  plan: string | null
  locale: string
  message: string
  status: 'new' | 'contacted' | 'qualified' | 'closed'
  admin_note: string | null
}

export function AdminDashboard() {
  const router = useRouter()
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [intent, setIntent] = useState('all')
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    const params = new URLSearchParams({ search, status, intent })
    const response = await fetch(`/api/admin/inquiries?${params}`, { cache: 'no-store' })
    if (response.status === 401) {
      router.replace('/admin/login')
      return
    }
    const body = await response.json()
    setInquiries(body.inquiries ?? [])
    setLoading(false)
  }, [intent, router, search, status])

  useEffect(() => {
    const timeout = window.setTimeout(() => { void load() }, 0)
    return () => window.clearTimeout(timeout)
  }, [load])
  const filtered = useMemo(() => inquiries, [inquiries])

  async function update(id: string, changes: { status?: Inquiry['status']; adminNote?: string }) {
    await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(changes),
    })
    await load()
  }

  async function remove(id: string) {
    if (!window.confirm('Delete this inquiry permanently?')) return
    await fetch(`/api/admin/inquiries/${encodeURIComponent(id)}`, { method: 'DELETE' })
    await load()
  }

  async function logout() {
    await fetch('/api/admin/auth/logout', { method: 'POST' })
    router.replace('/admin/login')
  }

  return (
    <main className="min-h-screen bg-[#f7f5fb] px-4 py-8 text-[#20183a] md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#e5dff2] bg-white px-5 py-4">
          <div><p className="text-xs font-bold uppercase text-[#6d3ed6]">Private admin</p><h1 className="mt-1 text-2xl font-bold">Customer inquiries</h1></div>
          <div className="flex gap-2">
            <Link href="/api/admin/inquiries/export" className="inline-flex h-10 items-center rounded-xl border border-[#dcd5ea] px-4 text-sm font-semibold">Export CSV</Link>
            <button onClick={logout} className="h-10 rounded-xl border border-[#dcd5ea] px-4 text-sm font-semibold">Sign out</button>
          </div>
        </header>
        <div className="mt-6 grid gap-3 md:grid-cols-[1fr_180px_180px_auto]">
          <input value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && load()} placeholder="Search inquiries..." className="h-12 rounded-xl border border-[#ddd6ec] bg-white px-4" />
          <select value={status} onChange={(event) => { setStatus(event.target.value); setTimeout(load, 0) }} className="h-12 rounded-xl border border-[#ddd6ec] bg-white px-3"><option value="all">All statuses</option><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="closed">Closed</option></select>
          <select value={intent} onChange={(event) => { setIntent(event.target.value); setTimeout(load, 0) }} className="h-12 rounded-xl border border-[#ddd6ec] bg-white px-3"><option value="all">All requests</option><option value="sales">Sales</option><option value="trial">Trial</option><option value="support">Support</option><option value="partners">Partners</option><option value="subscription">Subscription</option></select>
          <button onClick={load} className="h-12 rounded-xl bg-[#6d3ed6] px-5 text-sm font-semibold text-white">Search</button>
        </div>
        {loading ? <p className="mt-8 text-sm">Loading inquiries...</p> : filtered.length === 0 ? <p className="mt-8 rounded-2xl border bg-white p-6">No inquiries found.</p> : (
          <div className="mt-6 grid gap-4">
            {filtered.map((inquiry) => (
              <article key={inquiry.id} className="rounded-2xl border border-[#e5dff2] bg-white p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><h2 className="text-lg font-bold">{inquiry.name}</h2><p className="text-sm text-[#766e8a]">{inquiry.company || 'Individual'} · {inquiry.intent}</p></div>
                  <select value={inquiry.status} onChange={(event) => update(inquiry.id, { status: event.target.value as Inquiry['status'] })} className="h-10 rounded-lg border border-[#ddd6ec] px-3 text-sm"><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="closed">Closed</option></select>
                </div>
                <div className="mt-4 grid gap-2 text-sm md:grid-cols-2">{inquiry.email && <p><strong>Email:</strong> {inquiry.email}</p>}{inquiry.phone && <p><strong>Phone:</strong> {inquiry.phone}</p>}{inquiry.service && <p><strong>Service:</strong> {inquiry.service}</p>}{inquiry.plan && <p><strong>Plan:</strong> {inquiry.plan}</p>}</div>
                <p className="mt-4 whitespace-pre-wrap rounded-xl bg-[#f7f5fb] p-4 text-sm">{inquiry.message}</p>
                <textarea key={`${inquiry.id}-${inquiry.admin_note ?? ''}`} defaultValue={inquiry.admin_note ?? ''} onBlur={(event) => { if (event.target.value !== (inquiry.admin_note ?? '')) update(inquiry.id, { adminNote: event.target.value }) }} placeholder="Private admin notes" className="mt-4 min-h-20 w-full rounded-xl border border-[#ddd6ec] px-3 py-3 text-sm" />
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="text-xs text-[#766e8a]">{new Date(inquiry.received_at).toLocaleString()}</p>
                  <button onClick={() => remove(inquiry.id)} className="text-xs font-semibold text-red-700">Delete inquiry</button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
