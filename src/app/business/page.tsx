import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPallet, faBox, faBroom } from '@fortawesome/free-solid-svg-icons'
import ServicesSection from '@/components/ServicesSection'

export default function Business() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] bg-theme-primary">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-img03.jpg"
            alt="Services hero"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="absolute inset-0"></div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">사업내용</h1>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 my-10">
            {/* 파렛트 */}
            <div className="text-left p-6">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                  <FontAwesomeIcon icon={faPallet} className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-theme-primary">파렛트</h2>
              </div>
              <p className="text-theme-muted mb-6">
                내구성과 위생성이 우수한 물류 운반용 파렛트로 다양한 크기와 하중을 지원합니다.
              </p>
              <ul className="space-y-3 text-theme-muted text-left">
                <li>• 경량성과 내구성을 겸빈 설계</li>
                <li>• 다양한 크기 및 하중 옵션</li>
                <li>• 위생적이고 재사용 가능</li>
              </ul>
            </div>

            {/* 컨테이너 */}
            <div className="text-left p-6">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                  <FontAwesomeIcon icon={faBox} className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-theme-primary">컨테이너</h2>
              </div>
              <p className="text-theme-muted mb-6">
                보관 및 운반용 플라스틱 컨테이너로 다양한 크기와 용도로 제작됩니다.
              </p>
              <ul className="space-y-3 text-theme-muted text-left">
                <li>• 다양한 크기와 용도로 제작</li>
                <li>• 쌍아 보관 및 운반 가능</li>
                <li>• 식품급 안전 소재 사용</li>
              </ul>
            </div>

            {/* 청소용품 & 포장재료 */}
            <div className="text-left p-6">
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                  <FontAwesomeIcon icon={faBroom} className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-theme-primary">청소용품 & 포장재료</h2>
              </div>
              <p className="text-theme-muted mb-6">
                청소용품과 포장재료까지 원스톱으로 공급하여 종합 물류 서비스를 제공합니다.
              </p>
              <ul className="space-y-3 text-theme-muted text-left">
                <li>• 다양한 청소용품 라인업</li>
                <li>• 최적의 포장재료 솔루션</li>
                <li>• 원스톱 공급 서비스</li>
              </ul>
            </div>
          </div>
        </div>
        <ServicesSection />
      </section>
    </>
  )
}
