import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  metadataBase: new URL('https://hnkcreate.com'),
  title: 'hnkcreate - 웹사이트 제작 전문회사',
  description: '브랜딩이 살아있는 반응형 홈페이지, B2B 기업 사이트, 랜딩 페이지까지. 성과를 만드는 웹사이트 제작은 hnkcreate.',
  keywords: [
    'hnkcreate',
    '웹사이트 제작',
    '홈페이지 제작',
    '기업 홈페이지',
    '웹디자인',
    '리브랜딩',
    'UI/UX',
    'Next.js',
    'React',
    '퍼포먼스 최적화',
    'SEO'
  ],
  authors: [{ name: 'hnkcreate' }],
  creator: 'hnkcreate',
  publisher: 'hnkcreate',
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
    url: 'https://hnkcreate.com',
    title: 'hnkcreate - 웹사이트 제작 전문회사',
    description: '브랜딩이 살아있는 반응형 홈페이지, B2B 기업 사이트, 랜딩 페이지 제작',
    siteName: 'hnkcreate',
    images: [
      {
        url: '/images/main.png',
        width: 1200,
        height: 630,
        alt: 'hnkcreate 메인 이미지'
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'hnkcreate - 웹사이트 제작 전문회사',
    description: '브랜딩이 살아있는 반응형 홈페이지, B2B 기업 사이트, 랜딩 페이지 제작',
    images: ['/images/main.png']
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
          <main className="flex-grow pt-20">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
