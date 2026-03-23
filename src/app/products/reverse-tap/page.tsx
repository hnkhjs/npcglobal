import Link from 'next/link'
import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: '리버스탭 - 엔피씨글로벌(주) | 맞춤 물류환경 솔루션',
  description:
    '혁신적인 맥주 디스펜서 리버스탭. 낭비 최소화, 빠른 속도, 인건비 절감, 광고 수익 창출까지 가능합니다.',
  keywords: ['리버스탭', 'ReverseTap', '맥주디스펜서', '맥주탭', '엔피씨글로벌'],
}

export default function ReverseTapPage() {
  const features = [
    {
      title: '맥주 낭비 최소화',
      description:
        '맥주가 아래에서 올라오기 때문에 흘리지 않고 낭비되는 맥주를 최소화 할 수 있습니다.',
      icon: '💧',
    },
    {
      title: '빠른 속도 & 일정한 토출',
      description:
        '기존 탭보다 잔채움 속도가 빠르며, 누구나 쉽게 동일한 속도로 일정한 양을 토출합니다.',
      icon: '⚡',
    },
    {
      title: '인건비 절감',
      description:
        '맥주가 자동적으로 차오르기 때문에 맥주를 채우는 동시에 다른 업무를 볼 수 있어 인건비도 절약할 수 있습니다.',
      icon: '💰',
    },
    {
      title: '광고 수익 창출',
      description:
        '전면부 디스플레이를 통해 광고를 삽입 가능합니다. 7인치 모니터가 장착되어 있으니 다양한 홍보 가능하여 광고 수입 창출도 가능합니다.',
      icon: '📺',
    },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[40vh]">
        <div className="absolute inset-0">
          <Image
            src="/images/products/reversetap/reversetap-hero.jpg"
            alt="파렛트 제품"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">리버스탭</h1>
            <p className="text-xl text-gray-200">ReverseTap - 혁신적인 맥주 디스펜서</p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="py-4 bg-theme-secondary">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <Link href="/" className="text-theme-accent hover:text-theme-primary">
              홈
            </Link>
            <span className="mx-2 text-theme-muted">/</span>
            <span className="text-theme-muted">제품</span>
            <span className="mx-2 text-theme-muted">/</span>
            <span className="text-theme-primary font-medium">리버스탭</span>
          </nav>
        </div>
      </section>

      {/* YouTube Video Section */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-video w-full rounded-xl overflow-hidden shadow-2xl">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/5mRBk1rQqJk"
              title="리버스탭 소개 영상"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Official Website Link Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              리버스탭 공식 웹사이트
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              더 자세한 정보와 제품 상세 내용을 확인하세요
            </p>
            <a
              href="http://www.reversetap.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-300 shadow-lg hover:shadow-xl font-bold text-lg"
            >
              <span className="mr-2">🌐</span>
              리버스탭 공식 사이트 방문하기
              <span className="ml-2">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">리버스탭의 주요 특징</h2>
            <p className="text-lg text-gray-600">
              혁신적인 기술로 맥주 서빙의 새로운 기준을 제시합니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Summary */}
      <section className="py-16 bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-12 text-center">
            <h3 className="text-3xl font-bold text-white mb-6">
              리버스탭으로 비즈니스를 혁신하세요
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">↓ 낭비</div>
                <p className="text-blue-100">맥주 손실 최소화</p>
              </div>
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">↑ 속도</div>
                <p className="text-blue-100">빠른 서빙</p>
              </div>
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">↓ 인건비</div>
                <p className="text-blue-100">효율적인 운영</p>
              </div>
              <div className="text-white">
                <div className="text-4xl font-bold mb-2">↑ 수익</div>
                <p className="text-blue-100">광고 수입 창출</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">리버스탭 도입 문의</h3>
          <p className="text-blue-100 mb-6">귀사의 매장에 리버스탭을 도입하여 경쟁력을 높이세요.</p>
          <Link
            href="/#contact"
            className="inline-flex items-center px-8 py-4 rounded-md bg-white text-blue-700 font-semibold hover:bg-blue-50 transition-colors text-lg"
          >
            상담 신청하기
          </Link>
        </div>
      </section>
    </div>
  )
}
