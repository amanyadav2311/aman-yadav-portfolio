import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/dm-sans'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './globals.css'
import { site } from '@/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.origin),
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/aman-96.png', type: 'image/png', sizes: '96x96' },
      { url: '/aman-pixel.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: { url: '/apple-touch-icon.png', type: 'image/png', sizes: '180x180' },
  },
  title: 'Design system · ' + site.name,
  description: 'The visual foundations of ' + site.name + '’s portfolio.',
  robots: { index: false, follow: false },
}

// Run before paint. System mode and unavailable storage both fall back to CSS.
const themeInit = "try{const t=localStorage.getItem('aman-theme');if(t==='dark'||t==='light')document.documentElement.dataset.theme=t}catch{}"

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html: themeInit}} /></head>
    <body>
      <a className="skip" href="#content">Skip to content</a>
      {children}
    </body>
  </html>
}
