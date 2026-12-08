import './globals.css'
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { ErrorBoundary } from './components/ErrorBoundary'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  preload: true,
})

export const metadata: Metadata = {
  metadataBase: new URL('https://chico.aimake.cc'),
  title: {
    default: 'Chico Gong — Voice AI, Knowledge Agents & Indie Products',
    template: '%s | Chico Gong'
  },
  description: 'Chico Gong — Working on Voice AI, Knowledge Agents, and independent products. Author of Illustrated Agent Systems and Chico Notes.',
  keywords: [
    'Chico Gong',
    'Haoran Gong',
    'Voice AI',
    'Knowledge Agent',
    'Knowledge Systems',
    'RAG',
    'AI Engineering',
    'Local-First AI',
    'Aimake Studio',
    'Chico Notes',
    'Illustrated Agent Systems',
  ],
  authors: [{ name: 'Chico Gong', url: 'https://chico.aimake.cc' }],
  creator: 'Chico Gong',
  publisher: 'Chico Gong',
  alternates: {
    canonical: '/',
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48', type: 'image/x-icon' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'zh_CN',
    url: 'https://chico.aimake.cc',
    title: 'Chico Gong — Voice AI, Knowledge Agents & Indie Products',
    description: 'Working on Voice AI, Knowledge Agents, and independent products. Author of Illustrated Agent Systems and Chico Notes.',
    siteName: 'Chico Gong',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Chico Gong — Voice AI, Knowledge Agents & Indie Products',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chico Gong — Voice AI, Knowledge Agents & Indie Products',
    description: 'Working on Voice AI, Knowledge Agents, and independent products.',
    creator: '@chicogong',
    images: ['/og-image.svg'],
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
  verification: {
    google: '01p8stpIcQDDBokaub6E3Luwr_bbTgg1FvOClREYrm0',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <ErrorBoundary>
          {children}
        </ErrorBoundary>
      </body>
    </html>
  )
}
