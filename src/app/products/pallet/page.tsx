'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FreeMode, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/free-mode'
import 'swiper/css/pagination'
import 'swiper/css/autoplay'
import palletData from '@/data/pallet-products.json'

interface ProductItem {
  model: string
  specifications?: string
  long_side?: string
  short_side?: string
  height?: string
  weight?: string
  material?: string
  features?: string
  load_capacity?: string
  capacity?: string
  external_dimensions?: string
  internal_dimensions?: string
  total_weight?: string
  pallet_specifications?: string
  fork_insertion?: string
  fork_height?: string
  packaging_weight?: string
  stacking_levels?: string
  image_url: string
}

interface ProductCategory {
  category: string
  items: ProductItem[]
}

export default function PalletPage() {
  const [activeTab, setActiveTab] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)

  const products: ProductCategory[] = palletData.products

  // 탭 변경 처리
  const handleTabChange = (index: number) => {
    setActiveTab(index)
  }

  const currentItems = products[activeTab]?.items || []

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[35vh] min-h-[280px]">
        <div className="absolute inset-0">
          <Image
            src="/images/backgrounds/background-plastic-img01.jpg"
            alt="파렛트 제품"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
              파렛트
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
              자동화창고 및 물류시스템용 고품질 파렛트 솔루션
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="py-3 bg-white border-b border-gray-200">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm flex items-center gap-2">
            <Link href="/" className="text-gray-500 hover:text-blue-600 transition-colors">
              홈
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-500">제품</span>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">파렛트</span>
          </nav>
        </div>
      </section>

      {/* Category Tabs Section */}
      <section className="bg-white border-b border-gray-100 h-28">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 h-full">
          {/* Tab Navigation - Swiper 슬라이드 */}
          <Swiper
            modules={[FreeMode, Pagination, Autoplay]}
            slidesPerView="auto"
            spaceBetween={0}
            freeMode={{
              enabled: true,
              sticky: false,
              momentum: true,
              momentumRatio: 1,
              momentumVelocityRatio: 1,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
            }}
            grabCursor={true}
            touchRatio={1.5}
            observer={true}
            observeParents={true}
            className="category-tabs-swiper h-full"
          >
            {products.map((category, index) => {
              const isActive = activeTab === index
              // 영문 괄호 부분만 제거 (대문자 영어로 시작하는 괄호)
              const koreanName = category.category.replace(/\s*\([A-Z][^)]*\)\s*$/, '').trim()
              const itemCount = category.items.length

              return (
                <SwiperSlide key={index} className="!w-auto !h-full">
                  <button
                    onClick={() => handleTabChange(index)}
                    className={`
                      px-6 h-full text-base font-medium transition-all duration-200 border-b-2 whitespace-nowrap flex items-center
                      ${
                        isActive
                          ? 'text-blue-600 border-blue-600'
                          : 'text-gray-500 border-transparent hover:text-gray-900 hover:border-gray-300'
                      }
                    `}
                  >
                    {koreanName} <sup className="text-xs text-gray-400 ml-1">{itemCount}</sup>
                  </button>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>
      </section>

      {/* Category Info Bar */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-6">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold">
                {products[activeTab]?.category || ''}
              </h2>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {currentItems.map((item, itemIndex) => (
              <div
                key={`${activeTab}-${itemIndex}`}
                onClick={() => setSelectedProduct(item)}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-gray-100 hover:border-blue-200 hover:-translate-y-1"
              >
                {/* Product Image */}
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={item.image_url || '/images/backgrounds/background-plastic-img01.jpg'}
                    alt={item.model}
                    fill
                    className="object-contain p-6 group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <h3 className="font-bold text-lg text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                    {item.model}
                  </h3>

                  <div className="space-y-2 text-sm">
                    {item.specifications && (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        <span className="text-gray-500">규격</span>
                        <span className="text-gray-900 font-medium ml-auto text-xs">
                          {item.specifications}
                        </span>
                      </div>
                    )}
                    {item.capacity && (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                        <span className="text-gray-500">용량</span>
                        <span className="text-gray-900 font-medium ml-auto">{item.capacity}</span>
                      </div>
                    )}
                    {item.weight && (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-gray-500">중량</span>
                        <span className="text-gray-900 font-medium ml-auto">{item.weight}</span>
                      </div>
                    )}
                    {item.material && (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                        <span className="text-gray-500">원료</span>
                        <span className="text-gray-900 font-medium ml-auto">{item.material}</span>
                      </div>
                    )}
                    {item.load_capacity && (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                        <span className="text-gray-500">적재하중</span>
                        <span className="text-gray-900 font-medium ml-auto text-xs">
                          {item.load_capacity}
                        </span>
                      </div>
                    )}
                  </div>

                  <button className="mt-5 w-full py-2.5 bg-gray-100 text-gray-700 rounded-xl font-medium group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    상세보기
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            맞춤 파렛트 솔루션이 필요하신가요?
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            고객의 물류환경에 최적화된 파렛트를 제안해드립니다. 전문 상담을 통해 최적의 솔루션을
            찾아보세요.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center px-8 py-4 rounded-xl bg-white text-blue-700 font-bold hover:bg-blue-50 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            견적 문의하기
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedProduct.model}</h2>
                <p className="text-sm text-gray-500 mt-1">제품 상세 정보</p>
              </div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
              >
                <svg
                  className="w-5 h-5 text-gray-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Product Image */}
                  <div className="relative h-80 rounded-2xl overflow-hidden">
                    <Image
                      src={
                        selectedProduct.image_url ||
                        '/images/backgrounds/background-plastic-img01.jpg'
                      }
                      alt={selectedProduct.model}
                      fill
                      className="object-contain p-8"
                    />
                  </div>

                  {/* Product Details */}
                  <div>
                    <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                      <span className="w-1 h-6 bg-blue-600 rounded-full"></span>
                      제품 사양
                    </h3>
                    <div className="space-y-3">
                      {[
                        { label: '모델명', value: selectedProduct.model },
                        { label: '규격', value: selectedProduct.specifications },
                        { label: '용량', value: selectedProduct.capacity },
                        { label: '외부치수', value: selectedProduct.external_dimensions },
                        { label: '내부치수', value: selectedProduct.internal_dimensions },
                        { label: '장측면', value: selectedProduct.long_side },
                        { label: '단측면', value: selectedProduct.short_side },
                        { label: '높이', value: selectedProduct.height },
                        { label: '중량', value: selectedProduct.weight },
                        { label: '원료', value: selectedProduct.material },
                        { label: '특징', value: selectedProduct.features },
                        { label: '적재하중', value: selectedProduct.load_capacity },
                        { label: '파렛트규격', value: selectedProduct.pallet_specifications },
                        { label: '포크삽입구', value: selectedProduct.fork_insertion },
                        { label: '포크높이', value: selectedProduct.fork_height },
                        { label: '포장가능중량', value: selectedProduct.packaging_weight },
                        { label: '적재가능단수', value: selectedProduct.stacking_levels },
                      ]
                        .filter(item => item.value)
                        .map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center py-2 border-b border-gray-100 last:border-0"
                          >
                            <span className="text-gray-500 text-sm w-28 flex-shrink-0">
                              {item.label}
                            </span>
                            <span className="text-gray-900 font-medium text-sm">{item.value}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex gap-4">
                  <Link
                    href="/#contact"
                    className="flex-1 py-3.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-center font-bold shadow-lg shadow-blue-600/30"
                    onClick={() => setSelectedProduct(null)}
                  >
                    견적 문의하기
                  </Link>
                  <button
                    onClick={() => setSelectedProduct(null)}
                    className="flex-1 py-3.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors font-medium"
                  >
                    닫기
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
