import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faCalculator } from '@fortawesome/free-solid-svg-icons'

export default function CTABannerSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/company-main.jpg"
          alt="엔피씨글로벌 본사"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2C3E50]/80 to-[#2C3E50]/80"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">맞춤 물류 솔루션이 필요하신가요?</h3>
        <p className="text-gray-200 mb-6">고객의 물류환경에 최적화된 제품을 제안해드립니다.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a href="#contact" className="inline-flex items-center px-8 py-4 rounded-lg bg-theme-accent text-white font-semibold hover:bg-theme-primary transition-colors shadow-lg">
            <FontAwesomeIcon icon={faPhone} className="mr-3 h-5 w-5" />
            문의하기
          </a>
          <a href="#contact" className="inline-flex items-center px-8 py-4 rounded-lg bg-white text-theme-primary font-semibold hover:bg-theme-secondary transition-colors shadow-lg">
            <FontAwesomeIcon icon={faCalculator} className="mr-3 h-5 w-5" />
            견적 문의
          </a>
        </div>
      </div>
    </section>
  )
}
