'use client'

import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const router = useRouter()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError('')
    const data = new FormData(event.currentTarget)
    const response = await fetch('/api/admin/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: data.get('username'), password: data.get('password') }),
    })
    if (response.ok) router.replace('/admin')
    else {
      setError('Invalid admin credentials.')
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[#120d26] px-4 py-16 text-white">
      <form onSubmit={submit} className="mx-auto max-w-md rounded-3xl border border-white/10 bg-[#211c38] p-8 shadow-2xl">
        <p className="text-sm font-semibold text-[#bda9ff]">Dir Technologies</p>
        <h1 className="mt-2 text-3xl font-bold">Admin sign in</h1>
        <label className="mt-7 block text-sm font-medium" htmlFor="username">Username</label>
        <input id="username" name="username" autoComplete="username" required className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-black/10 px-4" />
        <label className="mt-5 block text-sm font-medium" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className="mt-2 h-12 w-full rounded-xl border border-white/15 bg-black/10 px-4" />
        {error && <p className="mt-4 text-sm text-red-200" role="alert">{error}</p>}
        <button disabled={loading} className="mt-6 h-12 w-full rounded-xl bg-[#6d3ed6] font-semibold disabled:opacity-60">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  )
}
