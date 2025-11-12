'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import vacuumFormingData from '@/data/vacuum-forming.json'

interface ProductItem {
  model: string
  specifications?: string
  material?: string
  features?: string
  image_url: string
}

interface ProductCategory {
  category: string
  items: ProductItem[]
}

export default function VacuumFormingPage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const products: ProductCategory[] = vacuumFormingData.products

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[40vh] bg-gradient-to-r from-[#2C3E50] to-[#34495E]">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/sample_img01.jpg"
            alt="진공성형 제품"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">진공성형 (Vacuum Forming)</h1>
            <p className="text-xl text-orange-100">Vacuum Forming - 정밀하고 효율적인 플라스틱 성형 솔루션</p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="py-4 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <Link href="/" className="text-blue-600 hover:text-blue-800">홈</Link>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-600">제품</span>
            <span className="mx-2 text-gray-400">/</span>
            <span className="text-gray-900 font-medium">진공성형 (Vacuum Forming)</span>
          </nav>
        </div>
      </section>

      {/* Products by Category */}
      <section className="py-20 bg-theme-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {products.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              {/* Category Title */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-theme-primary mb-2">{category.category}</h2>
                <div className="h-1 w-24 bg-theme-accent rounded"></div>
              </div>

              {/* Product Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {category.items.map((item, itemIndex) => (
                  <div
                    key={itemIndex}
                    onClick={() => setSelectedProduct(item)}
                    className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer group"
                  >
                    <div className="relative h-48 bg-white">
                      <Image
                        src={item.image_url}
                        alt={item.model}
                        fill
                        className="object-contain p-4 group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-gray-900 mb-2">{item.model}</h3>
                      <div className="space-y-1 text-sm text-gray-600">
                        <p><span className="font-medium">규격:</span> {item.specifications}</p>
                        <p><span className="font-medium">원료:</span> {item.material}</p>
                        {item.features && (
                          <p><span className="font-medium">특징:</span> {item.features}</p>
                        )}
                      </div>
                      <button className="mt-4 w-full py-2 bg-theme-accent text-white rounded hover:bg-theme-primary transition-colors text-sm font-medium">
                        상세보기
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">진공성형의 주요 특징</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-orange-600 mb-4">🎯</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">정밀한 성형</h3>
              <p className="text-gray-600">복잡한 형상도 정확하게 구현하여 고품질 제품을 제작합니다.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-orange-600 mb-4">⚡</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">빠른 생산</h3>
              <p className="text-gray-600">대량 생산에 적합하여 원가 절약과 효율적인 생산이 가능합니다.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-orange-600 mb-4">🔧</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">맞춤 제작</h3>
              <p className="text-gray-600">고객의 요구사항에 맞는 맞춤형 제품을 정확하게 제작합니다.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-orange-600 mb-4">💪</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">내구성</h3>
              <p className="text-gray-600">PVC, ABS, PET 등 고품질 소재로 제작되어 내구성이 우수합니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-orange-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">맞춤 진공성형 솔루션이 필요하신가요?</h3>
          <p className="text-orange-100 mb-6">고객의 요구사항에 최적화된 진공성형 제품을 제안해드립니다.</p>
          <Link href="/#contact" className="inline-flex items-center px-6 py-3 rounded-md bg-white text-orange-700 font-semibold hover:bg-orange-50 transition-colors">
            견적 문의
          </Link>
        </div>
      </section>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div 
            className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">{selectedProduct.model}</h2>
              <button
                onClick={() => setSelectedProduct(null)}
                className="text-gray-400 hover:text-gray-600 text-3xl font-light leading-none"
              >
                ×
              </button>
            </div>
            
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Product Image */}
                <div className="relative h-80 bg-white rounded-lg">
                  <Image
                    src={selectedProduct.image_url}
                    alt={selectedProduct.model}
                    fill
                    className="object-contain p-8"
                  />
                </div>

                {/* Product Details */}
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">제품 사양</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex border-b border-gray-200 py-2">
                        <span className="font-medium text-gray-700 w-1/3">모델명</span>
                        <span className="text-gray-900 w-2/3">{selectedProduct.model}</span>
                      </div>
                      <div className="flex border-b border-gray-200 py-2">
                        <span className="font-medium text-gray-700 w-1/3">규격</span>
                        <span className="text-gray-900 w-2/3">{selectedProduct.specifications}</span>
                      </div>
                      <div className="flex border-b border-gray-200 py-2">
                        <span className="font-medium text-gray-700 w-1/3">원료</span>
                        <span className="text-gray-900 w-2/3">{selectedProduct.material}</span>
                      </div>
                      {selectedProduct.features && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">특징</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.features}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex gap-4">
                <Link 
                  href="/#contact" 
                  className="flex-1 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-center font-medium"
                  onClick={() => setSelectedProduct(null)}
                >
                  견적 문의하기
                </Link>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  닫기
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}