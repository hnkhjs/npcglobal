'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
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
  items: ProductItem[]
}

export default function ContainerPage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const products: ProductCategory[] = containerData.products

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[40vh] bg-gradient-to-r from-[#2C3E50] to-[#34495E]">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/products/container/container_01.png"
            alt="상자 제품"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">상자</h1>
            <p className="text-xl text-gray-200">Container - 다양한 용도의 보관 및 운반용 상자</p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="py-4 bg-theme-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <Link href="/" className="text-theme-accent hover:text-theme-primary">홈</Link>
            <span className="mx-2 text-theme-muted">/</span>
            <span className="text-theme-muted">제품</span>
            <span className="mx-2 text-theme-muted">/</span>
            <span className="text-theme-primary font-medium">상자</span>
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
                        <p><span className="font-medium">용량:</span> {item.capacity}</p>
                        <p><span className="font-medium">외부치수:</span> {item.external_dimensions}</p>
                        {item.material && (
                          <p><span className="font-medium">재질:</span> {item.material}</p>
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

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">맞춤 상자 솔루션이 필요하신가요?</h3>
          <p className="text-blue-100 mb-6">고객의 특별한 요구사항에 맞는 맞춤 제작도 가능합니다.</p>
          <Link href="/#contact" className="inline-flex items-center px-6 py-3 rounded-md bg-white text-blue-700 font-semibold hover:bg-blue-50 transition-colors">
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
                        <span className="font-medium text-gray-700 w-1/3">용량</span>
                        <span className="text-gray-900 w-2/3">{selectedProduct.capacity}</span>
                      </div>
                      <div className="flex border-b border-gray-200 py-2">
                        <span className="font-medium text-gray-700 w-1/3">외부치수</span>
                        <span className="text-gray-900 w-2/3">{selectedProduct.external_dimensions}</span>
                      </div>
                      {selectedProduct.internal_dimensions && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">내부치수</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.internal_dimensions}</span>
                        </div>
                      )}
                      {selectedProduct.effective_internal_dimensions && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">유효내부치수</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.effective_internal_dimensions}</span>
                        </div>
                      )}
                      {selectedProduct.cover_height && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">덮개높이</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.cover_height}</span>
                        </div>
                      )}
                      {selectedProduct.compression_load && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">압축하중</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.compression_load}</span>
                        </div>
                      )}
                      {selectedProduct.load_capacity && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">적재하중</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.load_capacity}</span>
                        </div>
                      )}
                      <div className="flex border-b border-gray-200 py-2">
                        <span className="font-medium text-gray-700 w-1/3">재질</span>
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
                  className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-center font-medium"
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

