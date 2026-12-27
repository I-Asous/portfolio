import './global.css'
import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { Header } from './components/header'
import { Footer } from './components/footer'
import { Intro } from './components/intro'
import { baseUrl } from './sitemap'

const description =
  'NYC-based software engineer and CS student at CUNY Hunter, building multi-agent AI systems, reinforcement-learning testbeds and full-stack products. Previously at NYC DOT and Clemson University.'

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Islam Asous: Software Engineer, AI & Full-Stack',
    template: '%s | Islam Asous',
  },
  description,
  openGraph: {
    title: 'Islam Asous: Software Engineer, AI & Full-Stack',
    description,
    url: baseUrl,
    siteName: 'Islam Asous',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} bg-paper text-ink`}
      suppressHydrationWarning
    >
      <head>
        {/* Hide the intro before first paint if it already played this session */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem('intro-seen'))document.documentElement.classList.add('intro-seen')}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <a
          href="#main"
          className="label sr-only z-[60] bg-signal px-3 py-2 text-white focus:not-sr-only focus:fixed focus:left-2 focus:top-2"
        >
          Skip to content
        </a>
        <Intro />
        <Header />
        <main id="main" className="flex flex-1 flex-col">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
