import '@/app/globals.css'
import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import { Instrument_Sans, Noto_Sans_Ethiopic, Playfair_Display } from 'next/font/google'
import { THEME_INIT_SCRIPT } from '@/lib/theme-script'

const instrument = Instrument_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-instrument',
  display: 'swap',
  preload: false,
})
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic',
  display: 'swap',
  preload: false,
})
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['italic'],
  variable: '--font-playfair',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = { title: 'Dir Technologies PLC' }
export const viewport: Viewport = { colorScheme: 'dark light' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${instrument.variable} ${ethiopic.variable} ${playfair.variable} scroll-smooth`}
    >
      <head>
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
