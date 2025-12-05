import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ScrollToTopButton from '@/components/ScrollToTopButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://npcglobal.co.kr'),
  title: '엔피씨글로벌(주) - 맞춤 물류환경 솔루션',
  description: '플라스틱 팰릿, 플라스틱 박스, 사무용품, 청소용품, 포장재료까지. 고객의 맞춤 물류환경 솔루션을 제공하는 엔피씨글로벌(주).',
  keywords: [
    '엔피씨글로벌',
    '플라스틱 팰릿',
    '플라스틱 박스',
    '물류솔루션',
    '사무용품',
    '의자',
    '책상',
    '청소용품',
    '포장재료',
    '물류환경',
    '부산글로벌'
  ],
  authors: [{ name: '엔피씨글로벌(주)' }],
  creator: '엔피씨글로벌(주)',
  publisher: '엔피씨글로벌(주)',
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
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    url: 'https://npcglobal.co.kr',
    title: '엔피씨글로벌(주) - 맞춤 물류환경 솔루션',
    description: '플라스틱 팰릿, 플라스틱 박스, 사무용품, 청소용품, 포장재료 등 맞춤 물류 솔루션',
    siteName: '엔피씨글로벌(주)',
    images: [
      {
        url: '/images/npcglobal_logo.png',
        width: 1200,
        height: 630,
        alt: '엔피씨글로벌 로고'
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '엔피씨글로벌(주) - 맞춤 물류환경 솔루션',
    description: '플라스틱 팰릿, 플라스틱 박스, 사무용품, 청소용품, 포장재료 등 맞춤 물류 솔루션',
    images: ['/images/npcglobal_logo.png']
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' }
    ],
    apple: [
      { url: '/apple-touch-icon.png' }
    ]
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow" style={{ paddingTop: '88px' }}>
            {children}
          </main>
          <Footer />
          <ScrollToTopButton />
        </div>
      </body>
    </html>
  )
}
