import React from 'react'
import Image from 'next/image'
import type { Metadata } from 'next'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faEnvelope, faMapMarkerAlt, faBuilding } from '@fortawesome/free-solid-svg-icons'
import VisitUsSection from '@/components/VisitUsSection'
import CompanyVideo from '@/components/CompanyVideo'

export const metadata: Metadata = {
  title: 'About - 엔피씨글로벌(주) | 맞춤 물류환경 솔루션',
  description:
    '엔피씨글로벌(주)는 고객의 맞춤 물류환경 솔루션을 제공하는 전문 업체입니다. 플라스틱 팰릿, 박스, 사무용품, 청소용품, 포장재료 등을 공급합니다.',
  keywords: [
    '엔피씨글로벌',
    '플라스틱 팰릿',
    '플라스틱 박스',
    '물류솔루션',
    '사무용품',
    '청소용품',
    '포장재료',
  ],
}

const AboutPage = () => {
  return (
    <>
      <section className="relative h-[40vh] bg-theme-primary">
        <div className="absolute inset-0">
          <Image
            src="/images/backgrounds/img-introduce-intro1.jpg"
            alt="About Hero Background"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="absolute inset-0"></div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">회사소개</h1>
        </div>
      </section>
      {/* Company intro video directly under the hero image */}
      <CompanyVideo backgroundColor="bg-gray-50" />
      <section className="py-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* 2 Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            {/* Left: Image */}
            <div className="relative h-96 md:h-[500px] rounded-xl overflow-hidden shadow-lg">
              <Image
                src="/images/hero-img02.jpg"
                alt="엔피씨글로벌 회사 소개"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Right: Company Description */}
            <div className="space-y-6">
              <div className="text-center md:text-left mb-6">
                <p
                  className="flex items-center justify-center md:justify-start gap-3 text-[5.2vw] md:text-[1.65vw] font-bold tracking-wide whitespace-nowrap"
                  style={{ color: '#bfa100' }}
                >
                  <span className="self-stretch w-[2px] md:w-[3px] bg-current flex-shrink-0"></span>
                  <span>
                    신뢰로 쌓아가는 선택의 기준,
                    <br className="md:hidden" />
                    엔피씨글로벌(주)
                  </span>
                  <span className="self-stretch w-[2px] md:w-[3px] bg-current flex-shrink-0"></span>
                </p>
              </div>

              <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-lg">
                <p className="text-theme-secondary leading-relaxed">
                  엔피씨글로벌(주)는 산업용 플라스틱 파렛트 및 박스 전문 제작·유통 기업으로, 물류
                  효율성과 보관 안정성을 극대화하는 이송 및 보관 토탈 솔루션을 제공합니다.
                  <br />
                  <br />
                  다양한 산업 현장에서 요구되는 내구성, 위생성, 환경적 기준을 충족하는 제품을
                  개발하며, 고객의 니즈에 맞춘 맞춤형 설계와 안정적인 공급망을 바탕으로 국내외
                  시장에서 신뢰받는 파트너로 자리매김하고 있습니다.
                  <br />
                  <br />
                  저희는 단순한 제품 공급을 넘어, 고객의 물류 환경을 최적화하는 스마트 솔루션을
                  제안합니다.
                  <br />
                  <br />
                  감사합니다.
                  <br />
                  <br />
                  대표이사 최정현
                </p>
                <div className="flex justify-end pt-4">
                  <Image
                    src="/images/npcglobal_logo.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                  <FontAwesomeIcon icon={faBuilding} className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-theme-primary">회사정보</h3>
              </div>
              <div className="space-y-2 text-theme-muted">
                <p className="font-semibold text-theme-primary">엔피씨글로벌(주)</p>
                <p>NPC Global Co., Ltd.</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                  <FontAwesomeIcon icon={faMapMarkerAlt} className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-theme-primary">주소</h3>
              </div>
              <div className="space-y-2 text-theme-muted">
                <p>부산광역시 강서구</p>
                <p>공항로 1409번길 42</p>
                <p>(대저1동)</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                  <FontAwesomeIcon icon={faPhone} className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-theme-primary">연락처</h3>
              </div>
              <div className="space-y-2 text-theme-muted">
                <p>
                  전화:{' '}
                  <a href="tel:051-972-5081" className="text-theme-accent hover:text-theme-primary">
                    051-972-5081
                  </a>
                </p>
                <p>팩스: 051-972-5082</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-theme-accent rounded-full flex items-center justify-center mr-4">
                  <FontAwesomeIcon icon={faEnvelope} className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-theme-primary">이메일</h3>
              </div>
              <div className="space-y-2 text-theme-muted">
                <a
                  href="mailto:jhchoi@npcglobal.co.kr"
                  className="text-theme-accent hover:text-theme-primary"
                >
                  jhchoi@npcglobal.co.kr
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <VisitUsSection />
    </>
  )
}

export default AboutPage
