import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { SiteShell } from '@/components/site-shell'
import { SITE_URL, type Locale } from '@/lib/site-config'

export const sharedMetadata: Metadata = {
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
}

export const sharedViewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#6d3ed6' },
    { media: '(prefers-color-scheme: dark)', color: '#17132a' },
  ],
}

export function LocalizedRootLayout({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <SiteShell locale={locale}>
      {children}
      {process.env.NODE_ENV === 'production' && Boolean(process.env.VERCEL) && <Analytics />}
    </SiteShell>
  )
}
