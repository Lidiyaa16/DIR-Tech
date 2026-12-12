import type { Metadata, Viewport } from 'next'
import '@/app/globals.css'
import { LocalizedRootLayout, sharedMetadata, sharedViewport } from '@/lib/root-layout'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  ...sharedMetadata,
  ...buildPageMetadata('en', 'home', '/'),
}

export const viewport: Viewport = sharedViewport

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <LocalizedRootLayout locale="en">{children}</LocalizedRootLayout>
}
