'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import cleanSystemData from '@/data/clean-system.json'

interface ProductItem {
  model: string
  specifications: string
  material: string
  features: string
  image_url: string
}

interface ProductCategory {
  category: string
  items: ProductItem[]
}

export default function CleanSystemPage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const products: ProductCategory[] = cleanSystemData.products

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[40vh] bg-gradient-to-r from-[#2C3E50] to-[#34495E]">
        <div className="absolute inset-0 opacity-80">
          <Image
            src="/images/products/clean/clean-nwb-40l.jpg"
            alt="환경용품 제품"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">환경 (Clean System)</h1>
            <p className="text-xl text-gray-200">Clean System - 청결하고 효율적인 환경 관리 솔루션</p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="py-4 bg-theme-secondary">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <Link href="/" className="text-theme-accent hover:text-theme-primary">홈</Link>
            <span className="mx-2 text-theme-muted">/</span>
            <span className="text-theme-muted">제품</span>
            <span className="mx-2 text-theme-muted">/</span>
            <span className="text-theme-primary font-medium">환경 (Clean System)</span>
          </nav>
        </div>
      </section>

      {/* Products by Category */}
      <section className="py-20 bg-theme-secondary">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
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
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Clean System의 주요 특징</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-green-600 mb-4">♻️</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">친환경 소재</h3>
              <p className="text-gray-600">H/D PE, ABS 등 친환경 소재로 제작되어 환경에 안전합니다.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-green-600 mb-4">🧹</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">위생적 관리</h3>
              <p className="text-gray-600">댐퍼, 폐달 등 다양한 기능으로 위생적인 환경을 유지합니다.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-green-600 mb-4">📏</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">다양한 용량</h3>
              <p className="text-gray-600">25L부터 1100L까지 다양한 용량으로 용도에 맞게 선택 가능합니다.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-green-600 mb-4">💪</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">내구성</h3>
              <p className="text-gray-600">고품질 소재로 제작되어 오래도록 사용할 수 있습니다.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-green-600">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">맞춤 환경 관리 솔루션이 필요하신가요?</h3>
          <p className="text-green-100 mb-6">고객의 환경에 최적화된 Clean System을 제안해드립니다.</p>
          <Link href="/#contact" className="inline-flex items-center px-6 py-3 rounded-md bg-white text-green-700 font-semibold hover:bg-green-50 transition-colors">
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
                  className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-center font-medium"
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