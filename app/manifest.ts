import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Chico Gong — Voice AI, Knowledge Agents & Indie Products',
    short_name: 'Chico Gong',
    description: 'Voice AI, Knowledge Agents, and independent products by Chico Gong',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#2563eb',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
    categories: ['technology', 'developer-tools'],
    lang: 'zh-CN',
  }
}
