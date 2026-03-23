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
import containerData from '@/data/container-products.json'

interface ProductItem {
  model: string
  capacity: string
  external_dimensions: string
  internal_dimensions: string
  effective_internal_dimensions: string
  cover_height?: string
  compression_load: string
  load_capacity: string
  material: string
  features: string
  image_url: string
}

interface ProductCategory {
  category: string
  items: ProductItem[] | { items: ProductItem[] }[]
}

// 카테고리 한글명 추출 함수 (영문 괄호 제거)
function getCategoryKoreanName(category: string): string {
  return category.replace(/\s*\([A-Z][^)]*\)\s*$/, '').trim()
}

export default function ContainerPage() {
  const [activeTab, setActiveTab] = useState(0)
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)

  const products: ProductCategory[] = containerData.products

  // 탭 변경 처리
  const handleTabChange = (index: number) => {
    setActiveTab(index)
  }

  // 현재 카테고리의 아이템 가져오기 (중첩 구조 처리)
  const getCurrentItems = (): ProductItem[] => {
    const category = products[activeTab]
    if (!category) return []

    // NBK 카테고리처럼 중첩된 items 구조 처리
    if (category.items.length > 0 && 'items' in category.items[0]) {
      return (category.items as { items: ProductItem[] }[]).flatMap(item => item.items)
    }
    return category.items as ProductItem[]
  }

  const currentItems = getCurrentItems()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[35vh] min-h-[280px]">
        <div className="absolute inset-0">
          <Image
            src="/images/products/container/container-hero.jpg"
            alt="컨테이너 제품"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center px-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 tracking-tight">
              컨테이너
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
              다양한 용도의 보관 및 운반용 컨테이너 솔루션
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
            <span className="text-gray-900 font-medium">컨테이너</span>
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
              const koreanName = getCategoryKoreanName(category.category)
              const itemCount =
                'items' in category.items[0]
                  ? (category.items as { items: ProductItem[] }[]).reduce(
                      (acc, item) => acc + item.items.length,
                      0
                    )
                  : category.items.length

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
            <div className="flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <span className="text-2xl font-bold">{currentItems.length}</span>
                <span className="text-blue-100 ml-1 text-sm">개 제품</span>
              </div>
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
                    src={item.image_url || '/images/products/container/container-hero.jpg'}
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
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      <span className="text-gray-500">용량</span>
                      <span className="text-gray-900 font-medium ml-auto">{item.capacity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-green-500"></span>
                      <span className="text-gray-500">외부치수</span>
                      <span className="text-gray-900 font-medium ml-auto text-xs">
                        {item.external_dimensions}
                      </span>
                    </div>
                    {item.material && (
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                        <span className="text-gray-500">재질</span>
                        <span className="text-gray-900 font-medium ml-auto">{item.material}</span>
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
            맞춤 컨테이너 솔루션이 필요하신가요?
          </h3>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
            고객의 특별한 요구사항에 맞는 맞춤 제작도 가능합니다. 전문 상담을 통해 최적의 솔루션을
            제안해 드립니다.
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
                        selectedProduct.image_url || '/images/products/container/container-hero.jpg'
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
                        { label: '용량', value: selectedProduct.capacity },
                        { label: '외부치수', value: selectedProduct.external_dimensions },
                        { label: '내부치수', value: selectedProduct.internal_dimensions },
                        {
                          label: '유효내부치수',
                          value: selectedProduct.effective_internal_dimensions,
                        },
                        { label: '덮개높이', value: selectedProduct.cover_height },
                        { label: '압축하중', value: selectedProduct.compression_load },
                        { label: '적재하중', value: selectedProduct.load_capacity },
                        { label: '재질', value: selectedProduct.material },
                        { label: '특징', value: selectedProduct.features },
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
