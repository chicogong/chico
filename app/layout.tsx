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
    default: 'Chico - Full-Stack AI Engineer',
    template: '%s | Chico'
  },
  description: 'Building Next-Gen AI Retrieval Engines, Big Data infrastructures, and Real-time Voice AI experiences that let people interact with software naturally.',
  keywords: ['Chico', 'Full-Stack AI Engineer', 'AI Retrieval', 'Big Data', 'Next.js', 'Voice AI', 'WebRTC', 'Tencent', 'AI Engineer', 'Conversational AI', 'Real-time Communication'],
  authors: [{ name: 'Chico', url: 'https://chico.aimake.cc' }],
  creator: 'Chico',
  publisher: 'Chico',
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
    title: 'Chico - Full-Stack AI Engineer',
    description: 'Building Next-Gen AI Retrieval Engines, Big Data infrastructures, and Real-time Voice AI experiences.',
    siteName: 'Chico Portfolio',
    images: [
      {
        url: '/og-image.svg',
        width: 1200,
        height: 630,
        alt: 'Chico - Full-Stack AI Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chico - Full-Stack AI Engineer',
    description: 'Building Next-Gen AI Retrieval Engines, Big Data infrastructures, and Real-time Voice AI experiences.',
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
