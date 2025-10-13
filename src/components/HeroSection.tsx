import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faEnvelope, faMapMarkerAlt } from '@fortawesome/free-solid-svg-icons'

export default function HeroSection() {
  return (
    <section className="relative h-[88vh]">
      <div className="absolute inset-0">
        <Image
          src="/images/hero-img01.jpg"
          alt="hnkcreate hero"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#2C3E50]/60 via-[#2C3E50]/40 to-white/0"></div>
      </div>
      <div className="relative h-full flex flex-col items-center justify-center">
        {/* Logo at the top */}
        <div className="mb-8">
          <Image
            src="/images/npcglobal_logo.png"
            alt="엔피씨글로벌 로고"
            width={240}
            height={240}
            className="mx-auto"
            priority
          />
        </div>
        
        <div className="text-center space-y-8 max-w-3xl mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white">
            엔피씨글로벌(주)
          </h1>
          <p className="text-xl md:text-2xl text-white">
            물류시스템 표준을 높이다
          </p>
          <p className="text-base md:text-lg text-gray-200">
            플라스틱 팰릿, 플라스틱 박스, 의자, 책상, 청소용품, 포장재료까지 원스톱 솔루션을 제공합니다.
          </p>
         <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <a href="#contact" className="inline-flex items-center px-12 py-5 rounded-lg bg-theme-accent text-white hover:bg-theme-primary transition-colors text-xl font-bold shadow-lg border-2 border-theme-primary">
              <FontAwesomeIcon icon={faPhone} className="mr-3 h-6 w-6" />
              문의하기
            </a>
          </div> 
        </div>
      </div>
    </section>
  )
}
