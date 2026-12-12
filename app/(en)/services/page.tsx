import { ServicesPageView } from '@/components/pages/services-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'services', '/services')

export default function EnglishServicesPage() {
  return <ServicesPageView locale="en" />
}
