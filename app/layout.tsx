import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'v0 App',
  description: 'Created with v0',
  generator: 'v0.app',
  applicationName: 'EAGLOPEN',
  appleWebApp: {
    title: 'EAGLOPEN',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    siteName: 'EAGLOPEN',
  },
  icons: {
    icon: [
      { url: '/favicon_v2.ico', sizes: '48x48' },
      { url: '/favicon48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/appletouch180.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
