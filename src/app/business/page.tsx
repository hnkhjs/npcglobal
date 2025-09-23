import Image from 'next/image'

export default function Business() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] bg-gray-900">
        <div className="absolute inset-0">
          <Image
            src="/images/elektror_img02.jpg"
            alt="Services hero"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">서비스</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">기업 홈페이지 제작</h2>
                <p className="text-gray-600 mb-6">브랜드 신뢰, 메시지 명확성, 전환을 위한 정보 설계로 코퍼레이트 사이트를 만듭니다.</p>
                <ul className="space-y-3 text-gray-600">
                  <li>• 브랜드 톤&매너 반영 UI</li>
                  <li>• 반응형 · 접근성</li>
                  <li>• 퍼포먼스/SEO 최적화</li>
                </ul>
              </div>
              <div className="relative h-80">
                <Image src="/images/image_04.png" alt="Corporate" fill className="object-cover rounded-lg" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 relative h-80">
                <Image src="/images/ptplasma_img02.jpg" alt="Landing" fill className="object-cover rounded-lg" />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold mb-6">랜딩 페이지</h2>
                <p className="text-gray-600 mb-6">명확한 가치제안과 스토리텔링으로 전환 중심의 랜딩을 설계합니다.</p>
                <ul className="space-y-3 text-gray-600">
                  <li>• 카피라이팅 · 아트디렉션</li>
                  <li>• A/B 테스트 고려 구조</li>
                  <li>• 분석/픽셀 연동</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold mb-6">UI/UX 디자인</h2>
                <p className="text-gray-600 mb-6">일관된 디자인 시스템과 사용자 플로우 최적화로 경험을 설계합니다.</p>
                <ul className="space-y-3 text-gray-600">
                  <li>• 디자인 시스템 · 컴포넌트</li>
                  <li>• IA/와이어/프로토타입</li>
                  <li>• 접근성 가이드 적용</li>
                </ul>
              </div>
              <div className="relative h-80">
                <Image src="/images/image_05.png" alt="UIUX" fill className="object-cover rounded-lg" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 relative h-80">
                <Image src="/images/deltaintec_img03.jpg" alt="Performance" fill className="object-cover rounded-lg" />
              </div>
              <div className="order-1 md:order-2">
                <h2 className="text-3xl font-bold mb-6">퍼포먼스 · SEO</h2>
                <p className="text-gray-600 mb-6">Next.js 기반으로 속도와 검색 가시성을 높입니다.</p>
                <ul className="space-y-3 text-gray-600">
                  <li>• 이미지 최적화/LCP 개선</li>
                  <li>• 메타/OG/구조화데이터</li>
                  <li>• Lighthouse 점수 개선</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <a href="/#contact" className="inline-flex items-center px-6 py-3 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors">프로젝트 문의</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
