import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About - hnkcreate | 웹사이트 제작 전문회사',
  description: 'hnkcreate는 브랜딩이 돋보이는 웹사이트를 만드는 크리에이티브 스튜디오입니다. 디자인, 개발, 퍼포먼스까지 한 번에.',
  keywords: [
    'hnkcreate',
    '웹사이트 제작',
    '기업 홈페이지',
    '웹디자인',
    'UI/UX',
    'Next.js',
    'SEO'
  ]
};

const AboutPage = () => {
  return (
    <div>
      <section className="relative h-[40vh] bg-gray-900">
        <div className="absolute inset-0">
          <Image
            src="/images/image_01.png"
            alt="About Hero Background"
            fill
            className="object-cover opacity-30"
            priority
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">About</h1>
        </div>
      </section>
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">hnkcreate</h2>
            <p className="text-lg text-gray-600">브랜딩을 살아 숨쉬게 만드는 웹사이트를 설계하고 제작합니다.</p>
          </div>

          <div className="space-y-16">
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-200">
              <h3 className="text-2xl font-bold mb-4">회사소개</h3>
              <p className="text-gray-700 leading-relaxed">
                당신의 아이디어, 우리가 현실로 만듭니다. <span className="font-semibold">Your Vision, Our Execution.</span>
                <br />
                한앤케이는 단순한 제작을 넘어 혁신적인 디지털 경험을 창조합니다. 고객의 아이디어에 생명을 불어넣고,
                데이터와 디자인이 어우러진 전략적인 솔루션으로 비즈니스의 다음 단계를 함께 합니다.
                <br />
                다수의 프로젝트에서 쌓아온 노하우는 도전적이고 창의적인 접근의 결과물입니다. 우리는 고객의 브랜드 가치가
                예측 가능한 성공을 넘어서도록 끊임없이 질문하고, 탐구하며, 최선의 답을 찾아 나갑니다.
              </p>
            </div>
            <div className="max-w-3xl mx-auto">
              <div className="relative h-72 md:h-96 rounded-xl overflow-hidden shadow-sm">
                <Image
                  src="/images/logo_box.jpg"
                  alt="hnkcreate brand"
                  fill
                  className="object-contain bg-white"
                  priority
                />
              </div>
            </div>
            <div className="mt-8">
              <h3 className="text-2xl font-bold mb-4">연락처</h3>
              <div className="space-y-2 text-gray-600">
                <p>프로젝트 상담: <a href="mailto:hello@hnkcreate.com" className="text-blue-600 hover:text-blue-800">hello@hnkcreate.com</a></p>
                <p>대표: 한종수</p>
                <p>주소: 부산광역시 부산진구 성지곡로 21, 703호</p>
                <p>사업자등록번호: 255-17-02488</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;
