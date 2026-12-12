import { HomePageView } from '@/components/pages/home-page'
import { buildPageMetadata } from '@/lib/seo'

export const metadata = buildPageMetadata('en', 'home', '/')

export default function EnglishHomePage() {
  return <HomePageView locale="en" />
}
