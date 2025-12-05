'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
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
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null)
  const products: ProductCategory[] = palletData.products

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[40vh]">
        <div className="absolute inset-0">
          <Image
            src="/images/backgrounds/background-plastic-img01.jpg"
            alt="파렛트 제품"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-700 mb-4">파렛트</h1>
            <p className="text-xl text-gray-700">Pallet - 자동화창고 및 물류시스템용 고품질 파렛트</p>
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
            <span className="text-theme-primary font-medium">파렛트</span>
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
                        {item.specifications && (
                          <p><span className="font-medium">규격:</span> {item.specifications}</p>
                        )}
                        {item.capacity && (
                          <p><span className="font-medium">용량:</span> {item.capacity}</p>
                        )}
                        {item.weight && (
                          <p><span className="font-medium">중량:</span> {item.weight}</p>
                        )}
                        {item.material && (
                          <p><span className="font-medium">원료:</span> {item.material}</p>
                        )}
                        {item.load_capacity && (
                          <p><span className="font-medium">적재하중:</span> {item.load_capacity}</p>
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
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">맞춤 파렛트 솔루션이 필요하신가요?</h3>
          <p className="text-blue-100 mb-6">고객의 물류환경에 최적화된 파렛트를 제안해드립니다.</p>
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
                        <span className="font-medium text-gray-700 w-1/3">모델명</span>
                        <span className="text-gray-900 w-2/3">{selectedProduct.model}</span>
                      </div>
                      {selectedProduct.specifications && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">규격</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.specifications}</span>
                        </div>
                      )}
                      {selectedProduct.capacity && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">용량</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.capacity}</span>
                        </div>
                      )}
                      {selectedProduct.external_dimensions && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">외부치수</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.external_dimensions}</span>
                        </div>
                      )}
                      {selectedProduct.internal_dimensions && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">내부치수</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.internal_dimensions}</span>
                        </div>
                      )}
                      {selectedProduct.long_side && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">장측면</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.long_side}</span>
                        </div>
                      )}
                      {selectedProduct.short_side && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">단측면</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.short_side}</span>
                        </div>
                      )}
                      {selectedProduct.height && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">높이</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.height}</span>
                        </div>
                      )}
                      {selectedProduct.weight && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">중량</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.weight}</span>
                        </div>
                      )}
                      {selectedProduct.material && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">원료</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.material}</span>
                        </div>
                      )}
                      {selectedProduct.features && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">특징</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.features}</span>
                        </div>
                      )}
                      {selectedProduct.load_capacity && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">적재하중</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.load_capacity}</span>
                        </div>
                      )}
                      {selectedProduct.pallet_specifications && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">파렛트규격</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.pallet_specifications}</span>
                        </div>
                      )}
                      {selectedProduct.fork_insertion && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">포크삽입구</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.fork_insertion}</span>
                        </div>
                      )}
                      {selectedProduct.fork_height && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">포크높이</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.fork_height}</span>
                        </div>
                      )}
                      {selectedProduct.packaging_weight && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">포장가능중량</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.packaging_weight}</span>
                        </div>
                      )}
                      {selectedProduct.stacking_levels && (
                        <div className="flex border-b border-gray-200 py-2">
                          <span className="font-medium text-gray-700 w-1/3">적재가능단수</span>
                          <span className="text-gray-900 w-2/3">{selectedProduct.stacking_levels}</span>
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
