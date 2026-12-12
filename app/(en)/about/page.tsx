import { AboutPageView } from '@/components/pages/about-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'about', '/about')

export default function EnglishAboutPage() {
  return <AboutPageView locale="en" />
}
