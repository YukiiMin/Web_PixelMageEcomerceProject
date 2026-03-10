import { Providers } from '@/components/providers'
import type { Metadata } from 'next'
import { Cinzel, Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'PixelMage — Astral Saga Forge',
  description: 'Khám Phá Thế Giới Tarot Huyền Bí & Thẻ Bài NFC',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // Hardcode dark mode via className="dark" for the root element
  return (
    <html lang="vi" className="dark scroll-smooth">
      <body
        className={`${inter.variable} ${cinzel.variable} font-sans antialiased min-h-screen bg-background`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
