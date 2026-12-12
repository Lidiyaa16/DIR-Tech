import { CustomersPageView } from '@/components/pages/customers-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'customers', '/customers')

export default function EnglishCustomersPage() {
  return <CustomersPageView locale="en" />
}
