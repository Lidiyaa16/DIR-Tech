import type { Metadata, Viewport } from 'next'
import '@/app/globals.css'
import { LocalizedRootLayout, sharedMetadata, sharedViewport } from '@/lib/root-layout'
import { buildPageMetadata } from '@/lib/seo'

export const metadata: Metadata = {
  ...sharedMetadata,
  ...buildPageMetadata('am', 'home', '/'),
}

export const viewport: Viewport = sharedViewport

export default function AmharicLayout({ children }: { children: React.ReactNode }) {
  return <LocalizedRootLayout locale="am">{children}</LocalizedRootLayout>
}
