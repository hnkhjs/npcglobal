'use client'

import Image from 'next/image'
import Link from 'next/link'

export default function PackingMaterialsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[40vh] bg-gradient-to-r from-[#2C3E50] to-[#34495E]">
        <div className="absolute inset-0 opacity-80">
          <Image
            src="/images/products/packing/packing-img01.jpg"
            alt="포장용품 제품"
            fill
            className="object-cover"
            priority
          />
        </div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              포장용품 (Packing Materials)
            </h1>
            <p className="text-xl text-gray-200">
              Packing Materials - 안전하고 효율적인 포장 솔루션
            </p>
          </div>
        </div>
      </section>

      {/* Breadcrumb */}
      <section className="py-4 bg-theme-secondary">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm">
            <Link href="/" className="text-theme-accent hover:text-theme-primary">
              홈
            </Link>
            <span className="mx-2 text-theme-muted">/</span>
            <span className="text-theme-muted">제품</span>
            <span className="mx-2 text-theme-muted">/</span>
            <span className="text-theme-primary font-medium">포장용품 (Packing Materials)</span>
          </nav>
        </div>
      </section>

      {/* Products by Category */}
      <section className="py-20 bg-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* 2x2 Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* 1. Multi_OPP Tape */}
            <div className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-gray-100 to-gray-50 px-6 py-4 border-b-2 border-gray-300">
                <h3 className="text-2xl font-bold text-gray-900">Multi_OPP Tape</h3>
              </div>
              <div className="p-6">
                {/* Product Images */}
                <div className="grid grid-cols-1 gap-4 mb-6">
                  <div className="relative h-40 bg-gray-50 rounded border border-gray-200">
                    <Image
                      src="/images/products/packing/packing-img02.png"
                      alt="Multi_OPP Tape"
                      fill
                      className="object-contain p-3"
                    />
                  </div>
                </div>

                {/* Product Table */}
                <div className="mb-6">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border-2 border-gray-400 text-sm">
                      <thead>
                        <tr className="bg-gray-200">
                          <th className="border-2 border-gray-400 px-3 py-2 text-left font-bold">
                            품명
                          </th>
                          <th className="border-2 border-gray-400 px-3 py-2 text-left font-bold">
                            규격
                          </th>
                          <th className="border-2 border-gray-400 px-3 py-2 text-center font-bold">
                            수량
                          </th>
                          <th className="border-2 border-gray-400 px-3 py-2 text-center font-bold">
                            박스당
                          </th>
                          <th className="border-2 border-gray-400 px-3 py-2 text-center font-bold">
                            비고
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">OPP 테이프 (라버)</td>
                          <td className="border-2 border-gray-400 px-3 py-2">48mm*38M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">50롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">53mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">OPP 테이프 (라버)</td>
                          <td className="border-2 border-gray-400 px-3 py-2">48mm*80M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">40롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">53mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">OPP 아크릴 (중)</td>
                          <td className="border-2 border-gray-400 px-3 py-2">48mm*38M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">50롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">50mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">OPP 아크릴 (중)</td>
                          <td className="border-2 border-gray-400 px-3 py-2">48mm*80M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">40롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">50mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">OPP 아크릴 (중)</td>
                          <td className="border-2 border-gray-400 px-3 py-2">48mm*1000M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">5롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">50mic</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Features Section */}
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h4 className="font-bold text-lg text-gray-900 mb-3">[특징]</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">•</span>
                      <span>
                        <strong>NO BREAK AT LOADING</strong> / 인장력이 좋은 테이프
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">•</span>
                      <span>
                        <strong>PRECISE SIZE CONTROL</strong> / 정확한 규격, 우수한 텐션
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">•</span>
                      <span>
                        <strong>SEALING MACHINE</strong> / 자동화 설비에 적합
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">•</span>
                      <span>
                        <strong>LOW TEMPERATURE</strong> / 저온에서도 강력한 접착력
                      </span>
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">•</span>
                      <span>기타 주문사이즈 가능</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 2. 보호점착 Tape */}
            <div className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-gray-100 to-gray-50 px-6 py-4 border-b-2 border-gray-300">
                <h3 className="text-2xl font-bold text-gray-900">보호점착 Tape</h3>
              </div>
              <div className="p-6">
                {/* Product Images */}
                <div className="grid grid-cols-1 gap-4 mb-6">
                  <div className="relative h-40 bg-gray-50 rounded border border-gray-200">
                    <Image
                      src="/images/products/packing/packing-img03.png"
                      alt="보호점착 Tape"
                      fill
                      className="object-contain p-3"
                    />
                  </div>
                </div>

                {/* Product Table */}
                <div className="mb-6">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border-2 border-gray-400 text-sm">
                      <thead>
                        <tr className="bg-gray-200">
                          <th className="border-2 border-gray-400 px-3 py-2 text-left font-bold">
                            품명
                          </th>
                          <th className="border-2 border-gray-400 px-3 py-2 text-left font-bold">
                            규격
                          </th>
                          <th className="border-2 border-gray-400 px-3 py-2 text-center font-bold">
                            수량
                          </th>
                          <th className="border-2 border-gray-400 px-3 py-2 text-center font-bold">
                            박스당
                          </th>
                          <th className="border-2 border-gray-400 px-3 py-2 text-center font-bold">
                            비고
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">보호 T 청색/투명</td>
                          <td className="border-2 border-gray-400 px-3 py-2">500mm*90M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">5롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">53mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">보호 T 청색/투명</td>
                          <td className="border-2 border-gray-400 px-3 py-2">1000mm*90M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">2롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">53mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">보호 T 청색/투명</td>
                          <td className="border-2 border-gray-400 px-3 py-2">500mm*140M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">4롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">50mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">보호 T 청색/투명</td>
                          <td className="border-2 border-gray-400 px-3 py-2">1000mm*140M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">2롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">50mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">보호 T 청색/투명</td>
                          <td className="border-2 border-gray-400 px-3 py-2">500mm*150M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">4롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">50mic</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">보호 T 청색/투명</td>
                          <td className="border-2 border-gray-400 px-3 py-2">1000mm*150M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">2롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">-</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-3 py-2">보호 T 청색/투명</td>
                          <td className="border-2 border-gray-400 px-3 py-2">600mm*140M</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">1</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">4롤</td>
                          <td className="border-2 border-gray-400 px-3 py-2 text-center">-</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Multi_Flex Stretch Film */}
            <div className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-gray-100 to-gray-50 px-6 py-4 border-b-2 border-gray-300">
                <h3 className="text-2xl font-bold text-gray-900">Multi_Flex Stretch Film</h3>
              </div>
              <div className="p-6">
                {/* Product Images */}
                <div className="grid grid-cols-1 gap-4 mb-6">
                  <div className="relative h-40 bg-gray-50 rounded border border-gray-200">
                    <Image
                      src="/images/products/packing/packing-img04.png"
                      alt="Multi_Flex Stretch Film"
                      fill
                      className="object-contain p-3"
                    />
                  </div>
                </div>

                {/* Product Table - 일반수동 */}
                <div className="mb-4">
                  <h4 className="font-bold text-md text-gray-900 mb-2">멀티플렉스 (일반수동)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border-2 border-gray-400 text-xs">
                      <thead>
                        <tr className="bg-gray-200">
                          <th className="border-2 border-gray-400 px-2 py-1 text-left font-bold">
                            품명
                          </th>
                          <th className="border-2 border-gray-400 px-2 py-1 text-left font-bold">
                            규격
                          </th>
                          <th className="border-2 border-gray-400 px-2 py-1 text-center font-bold">
                            수량
                          </th>
                          <th className="border-2 border-gray-400 px-2 py-1 text-center font-bold">
                            박스당
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">15*500*300</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">15*500*350</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">17*500*300</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">17*500*350</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">20*500*240</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">20*500*300</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">20*500*350</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">25*500*200</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">25*500*240</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">30*500*200</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Product Table - 기능성수동 */}
                <div className="mb-6">
                  <h4 className="font-bold text-md text-gray-900 mb-2">멀티플렉스 (기능성수동)</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border-2 border-gray-400 text-xs">
                      <thead>
                        <tr className="bg-gray-200">
                          <th className="border-2 border-gray-400 px-2 py-1 text-left font-bold">
                            품명
                          </th>
                          <th className="border-2 border-gray-400 px-2 py-1 text-left font-bold">
                            규격
                          </th>
                          <th className="border-2 border-gray-400 px-2 py-1 text-center font-bold">
                            수량
                          </th>
                          <th className="border-2 border-gray-400 px-2 py-1 text-center font-bold">
                            박스당
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">15*500*300</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">17*500*300</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">20*500*240</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">20*500*350</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">25*500*200</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-2 py-1">-</td>
                          <td className="border-2 border-gray-400 px-2 py-1">25*500*300</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">1</td>
                          <td className="border-2 border-gray-400 px-2 py-1 text-center">4롤</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* 4. IBC */}
            <div className="bg-white border-2 border-gray-300 rounded-lg overflow-hidden shadow-lg">
              <div className="bg-gradient-to-r from-gray-100 to-gray-50 px-6 py-4 border-b-2 border-gray-300">
                <h3 className="text-2xl font-bold text-gray-900">IBC</h3>
              </div>
              <div className="p-6">
                {/* Product Image */}
                <div className="relative h-64 bg-gray-50 rounded border border-gray-200 mb-6">
                  <Image
                    src="/images/products/packing/packing-img01.jpg"
                    alt="IBC"
                    fill
                    className="object-contain p-4"
                  />
                </div>

                {/* Product Table */}
                <div className="mb-6">
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border-2 border-gray-400 text-sm">
                      <tbody>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100 w-1/2">
                            총 용량(Brimful Capacity)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">1,080ℓ</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            길이 (Length)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">1,200mm ± 5mm</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            폭 (Width)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">1,000mm ± 5mm</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            높이 (Height)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">1,145mm ± 5mm</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            제품 중량 (Product Weight)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">57kg ± 2kg</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            20°C에서 용량 (Capacity at 20°C)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">1,050ℓ ± 5ℓ</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            시험 압력(게이지압) (Test Pressure (Gauge Pressure))
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">1.0 bar</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            최대 충전 / 배출압력 (Max Fill / Discharge Pressure)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">1,080ℓ / 0.1 bar</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            최대 허용 겹침적재 하중 (Max Permissible Stacking Load)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2">1,700kg</td>
                        </tr>
                        <tr className="hover:bg-gray-50">
                          <td className="border-2 border-gray-400 px-4 py-2 font-semibold bg-gray-100">
                            UN마크 (UN Mark)
                          </td>
                          <td className="border-2 border-gray-400 px-4 py-2 text-xs">
                            31HA1/Y/월년/ROK/KR-ANC-HS-1000/4056/2012/1080L/57KG/100kPa
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            포장용품의 주요 특징
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-blue-600 mb-4">🛡️</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">충격 보호</h3>
              <p className="text-gray-600">제품을 안전하게 보호하여 운송 중 손상을 방지합니다.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-blue-600 mb-4">♻️</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">친환경</h3>
              <p className="text-gray-600">
                재활용 가능한 소재로 환경을 생각하는 포장재를 제공합니다.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-blue-600 mb-4">💰</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">경제적</h3>
              <p className="text-gray-600">비용 효율적인 포장 솔루션으로 원가 절감을 실현합니다.</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl text-blue-600 mb-4">🎯</div>
              <h3 className="font-semibold text-xl text-gray-900 mb-2">다양성</h3>
              <p className="text-gray-600">
                다양한 제품과 용도에 맞는 포장재를 선택할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            맞춤 포장 솔루션이 필요하신가요?
          </h3>
          <p className="text-blue-100 mb-6">
            고객의 요구사항에 최적화된 포장용품을 제안해드립니다.
          </p>
          <Link
            href="/#contact"
            className="inline-flex items-center px-6 py-3 rounded-md bg-white text-blue-700 font-semibold hover:bg-blue-50 transition-colors"
          >
            견적 문의
          </Link>
        </div>
      </section>
    </div>
  )
}
