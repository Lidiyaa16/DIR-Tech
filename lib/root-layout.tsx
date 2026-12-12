import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Inter, Noto_Sans_Ethiopic, Plus_Jakarta_Sans } from 'next/font/google'
import { SiteShell } from '@/components/site-shell'
import { SITE_URL, type Locale } from '@/lib/site-config'
import { THEME_INIT_SCRIPT } from '@/lib/theme-script'

// App Router root layouts support beforeInteractive; the theme must be set before hydration.
/* eslint-disable @next/next/no-before-interactive-script-outside-document */

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic',
  display: 'swap',
})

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
  const fontClasses =
    locale === 'am'
      ? `${inter.variable} ${jakarta.variable} ${ethiopic.variable}`
      : `${inter.variable} ${jakarta.variable}`

  return (
    <html lang={locale} suppressHydrationWarning className={`${fontClasses} scroll-smooth`}>
      <Script id="theme-init" strategy="beforeInteractive">
        {THEME_INIT_SCRIPT}
      </Script>
      <body className="font-sans antialiased">
        <SiteShell locale={locale}>{children}</SiteShell>
        {process.env.NODE_ENV === 'production' && Boolean(process.env.VERCEL) && <Analytics />}
      </body>
    </html>
  )
}
