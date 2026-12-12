import { ServicesPageView } from '@/components/pages/services-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('am', 'services', '/services')

export default function AmharicServicesPage() {
  return <ServicesPageView locale="am" />
}
