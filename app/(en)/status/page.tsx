import { StatusPageView } from '@/components/pages/status-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'status', '/status')

export default function EnglishStatusPage() {
  return <StatusPageView locale="en" />
}
