import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono, Noto_Sans_Ethiopic, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
})
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
  display: 'swap',
})
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Dir Technologies PLC | IT Consulting, Web & Software Development in Ethiopia',
  description:
    'Dir Technologies PLC is an Addis Ababa technology company offering IT consulting, web development, custom software and Mela ERP for Ethiopian businesses. ዲር ቴክኖሎጂስ፡ የአይቲ ማማከር፣ የድረ-ገጽ እና የሶፍትዌር ልማት።',
  keywords: [
    'Dir Technologies',
    'IT consulting Ethiopia',
    'web development Addis Ababa',
    'software development Ethiopia',
    'Mela ERP',
    'ዲር ቴክኖሎጂስ',
    'ሶፍትዌር ልማት',
  ],
  openGraph: {
    title: 'Dir Technologies PLC | Connect · Create · Innovate',
    description: 'Your Business, Connected. Your Growth, Automated. IT consulting, web and software development in Ethiopia.',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['am_ET'],
    siteName: 'Dir Technologies PLC',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#6d3ed6' },
    { media: '(prefers-color-scheme: dark)', color: '#090714' },
  ],
}

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('dir-theme');
    var dark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    if (dark) {
      document.documentElement.classList.add('dark');
      document.documentElement.style.colorScheme = 'dark';
    }
  } catch (e) {}
})();
`

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jakarta.variable} ${mono.variable} ${ethiopic.variable} scroll-smooth`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && Boolean(process.env.VERCEL) && <Analytics />}
      </body>
    </html>
  )
}
