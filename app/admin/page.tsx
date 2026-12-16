import { redirect } from 'next/navigation'
import { getAdminSession } from '@/lib/admin-auth'
import { AdminDashboard } from '@/components/admin/admin-dashboard'

export default async function AdminPage() {
  if (!await getAdminSession()) redirect('/admin/login')
  return <AdminDashboard />
}
