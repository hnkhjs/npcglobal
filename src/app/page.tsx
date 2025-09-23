import Image from 'next/image'

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[88vh]">
        <div className="absolute inset-0">
          <Image
            src="/images/hero_img01.jpg"
            alt="hnkcreate hero"
            fill
            className="object-cover opacity-30"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/60 via-gray-900/40 to-white/0"></div>
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center space-y-8 max-w-3xl mx-auto px-4">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900">
              hnkcreate
            </h1>
            <p className="text-xl md:text-2xl text-gray-700">
              당신의 아이디어, 우리가 현실로 만듭니다.
            </p>
            <p className="text-base md:text-lg text-gray-600">
              Your Vision, Our Execution. 데이터와 디자인이 만난 전략으로 비즈니스의 다음 단계를 여세요.
            </p>
            <div className="flex items-center justify-center gap-4 pt-4">
              <a href="/business" className="inline-flex items-center px-6 py-3 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition-colors">서비스 보기</a>
              <a href="#contact" className="inline-flex items-center px-6 py-3 rounded-md border border-gray-300 text-gray-800 hover:bg-gray-100 transition-colors">프로젝트 문의</a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">우리가 만드는 것</h2>
            <p className="mt-4 text-lg text-gray-600">아이디어가 성과가 되는 순간, 웹사이트는 가장 강력한 무대가 됩니다</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold mb-2">기업 홈페이지</h3>
              <p className="text-gray-600">브랜딩/신뢰/전환을 고려한 맞춤형 코퍼레이트 사이트</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold mb-2">랜딩 페이지</h3>
              <p className="text-gray-600">캠페인/제품 런칭에 최적화된 고전환 랜딩</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold mb-2">UI/UX 디자인</h3>
              <p className="text-gray-600">사용자 흐름과 브랜드를 반영한 디자인 시스템</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h3 className="text-xl font-semibold mb-2">퍼포먼스 · SEO</h3>
              <p className="text-gray-600">Next.js 기반 속도/접근성/검색 최적화</p>
            </div>
          </div>
        </div>
      </section>

      {/* Showcase */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Selected Works</h2>
            <p className="mt-4 text-lg text-gray-600">디자인이 말해주는 결과물</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm">
              <Image src="/images/sample_img01.jpg" alt="work 1" fill className="object-cover blur-sm" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white font-semibold">Corporate Website</div>
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm">
              <Image src="/images/sample_img01.jpg" alt="work 2" fill className="object-cover blur-sm" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white font-semibold">Product Landing</div>
            </div>
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm">
              <Image src="/images/sample_img01.jpg" alt="work 3" fill className="object-cover blur-sm" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
              <div className="absolute bottom-4 left-4 text-white font-semibold">Brand Site</div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">프로세스</h2>
            <p className="mt-4 text-lg text-gray-600">명확한 커뮤니케이션과 체계적인 진행</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h4 className="font-semibold mb-2">1. 상담</h4>
              <p className="text-gray-600">목표/예산/일정 정리</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h4 className="font-semibold mb-2">2. 기획</h4>
              <p className="text-gray-600">IA/와이어프레임/카피</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h4 className="font-semibold mb-2">3. 디자인·개발</h4>
              <p className="text-gray-600">UI/UX·반응형·최적화</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
              <h4 className="font-semibold mb-2">4. 런칭·운영</h4>
              <p className="text-gray-600">QA·배포·지속 개선</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">비전을 성과로. 지금 시작하세요.</h3>
          <p className="text-blue-100 mb-6">짧은 브리프만으로도 정확한 방향을 제시합니다.</p>
          <a href="#contact" className="inline-flex items-center px-6 py-3 rounded-md bg-white text-blue-700 font-semibold hover:bg-blue-50 transition-colors">프로젝트 문의</a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Contact</h2>
            <p className="mt-3 text-gray-600">프로젝트 범위와 일정, 예산을 알려주시면 빠르게 회신드립니다. 아이디어 단계여도 괜찮습니다.</p>
          </div>
          <div className="text-center space-y-2">
            <p>웹사이트 제작 문의: <a href="mailto:hello@hnkcreate.com" className="text-blue-600 hover:text-blue-800">hello@hnkcreate.com</a></p>
            <p>웹사이트: <a href="https://hnkcreate.com" className="text-blue-600 hover:text-blue-800" target="_blank" rel="noopener noreferrer">hnkcreate.com</a></p>
          </div>
        </div>
      </section>
    </>
  )
}
