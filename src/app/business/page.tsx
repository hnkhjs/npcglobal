import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPallet, faBox, faChair, faBroom, faPhone } from '@fortawesome/free-solid-svg-icons'

export default function Business() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] bg-theme-primary">
        <div className="absolute inset-0">
          <Image
            src="/images/backgrounds/background-plastic-img02.jpg"
            alt="Services hero"
            fill
            className="object-cover opacity-80"
            priority
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E50]/80 to-[#2C3E50]/80"></div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">사업내용</h1>
        </div>
      </section>

      <section className="py-20 bg-theme-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-6">
                  <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                    <FontAwesomeIcon icon={faPallet} className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-theme-primary">플라스틱 팰릿</h2>
                </div>
                <p className="text-theme-muted mb-6">내구성과 위생성이 우수한 물류 운반용 팰릿으로 다양한 크기와 하중을 지원합니다.</p>
                <ul className="space-y-3 text-theme-muted text-left">
                  <li>• 경량성과 내구성을 겸빈 설계</li>
                  <li>• 다양한 크기 및 하중 옵션</li>
                  <li>• 위생적이고 재사용 가능</li>
                </ul>
              </div>
              <div className="relative h-80 bg-white rounded-lg overflow-hidden shadow-lg">
                <Image src="/images/banner-img01.png" alt="Corporate" fill className="object-contain p-4" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-80 bg-white rounded-lg overflow-hidden shadow-lg">
                <Image src="/images/banner-img02.png" alt="Landing" fill className="object-contain p-4" />
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-6">
                  <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                    <FontAwesomeIcon icon={faBox} className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-theme-primary">플라스틱 박스</h2>
                </div>
                <p className="text-theme-muted mb-6">보관 및 운반용 플라스틱 박스로 다양한 크기와 용도로 제작됩니다.</p>
                <ul className="space-y-3 text-theme-muted text-left">
                  <li>• 다양한 크기와 용도로 제작</li>
                  <li>• 쌍아 보관 및 운반 가능</li>
                  <li>• 식품급 안전 소재 사용</li>
                </ul>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-6">
                  <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                    <FontAwesomeIcon icon={faChair} className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-theme-primary">사무용품</h2>
                </div>
                <p className="text-theme-muted mb-6">사무환경 개선을 위한 의자, 책상 등 다양한 사무용 가구를 제공합니다.</p>
                <ul className="space-y-3 text-theme-muted text-left">
                  <li>• 인체공학적 디자인 의자</li>
                  <li>• 작업 효율성을 높이는 책상</li>
                  <li>• 다양한 사이즈와 디자인</li>
                </ul>
              </div>
              <div className="relative h-80 bg-white rounded-lg overflow-hidden shadow-lg">
                <Image src="/images/banner-img01.png" alt="UIUX" fill className="object-contain p-4" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative h-80 bg-white rounded-lg overflow-hidden shadow-lg">
                <Image src="/images/banner-img02.png" alt="Performance" fill className="object-contain p-4" />
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-6">
                  <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                    <FontAwesomeIcon icon={faBroom} className="h-8 w-8 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-theme-primary">청소용품 & 포장재료</h2>
                </div>
                <p className="text-theme-muted mb-6">청소용품과 포장재료까지 원스톱으로 공급하여 종합 물류 서비스를 제공합니다.</p>
                <ul className="space-y-3 text-theme-muted text-left">
                  <li>• 다양한 청소용품 라인업</li>
                  <li>• 최적의 포장재료 솔루션</li>
                  <li>• 원스톱 공급 서비스</li>
                </ul>
              </div>
            </div>

            <div className="text-center">
              <Link href="/#contact" className="inline-flex items-center px-8 py-4 rounded-lg bg-theme-accent text-white hover:bg-theme-primary transition-colors shadow-lg">
                <FontAwesomeIcon icon={faPhone} className="mr-3 h-5 w-5" />
                견적 문의
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
