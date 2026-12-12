import { CustomersPageView } from '@/components/pages/customers-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'customers', '/customers')

export default function AmharicCustomersPage() {
  return <CustomersPageView locale="am" />
}
