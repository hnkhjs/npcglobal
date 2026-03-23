'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const productImages = [
  '/images/products/container/container-01.jpg',
  '/images/products/container/container-02.jpg',
  '/images/products/container/container-03.jpg',
  '/images/products/chair-table/chair-ngc-500.jpg',
  '/images/products/chair-table/chair-ngc-501.jpg',
  '/images/products/chair-table/chair-ngc-513.jpg',
  '/images/products/clean/clean-nwb-1100.jpg',
  '/images/products/clean/clean-nwb-25.jpg',
  '/images/products/clean/clean-nwb-40l.jpg',
  '/images/products/clean/clean-nwb-60l-2.jpg',
  '/images/products/corrugated/corrugated-abtype.jpg',
  '/images/products/corrugated/corrugated-actype.jpg',
  '/images/products/corrugated/corrugated-atype.jpg',
  '/images/products/pallet/pallet-AT4-110-110R.jpg',
  '/images/products/pallet/pallet-AT4-117-117.jpg',
  '/images/products/reversetap/reversetap-01.jpg',
  '/images/products/vacuum-forming/vacuum-forming-img01.jpg',
  '/images/products/vacuum-forming/vacuum-forming-img02.jpg',
  '/images/products/vacuum-forming/vacuum-forming-img03.jpg',
  '/images/products/packing/packing-img01.jpg',
]

export default function ProductSlider() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">제품 갤러리</h2>
          <p className="text-lg text-gray-600">엔피씨글로벌의 다양한 제품들을 확인해보세요</p>
        </div>

        <div className="relative">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={{
              nextEl: '.swiper-button-next-custom',
              prevEl: '.swiper-button-prev-custom',
            }}
            pagination={{
              clickable: true,
              el: '.swiper-pagination-custom',
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 3,
                spaceBetween: 30,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 30,
              },
              1280: {
                slidesPerView: 5,
                spaceBetween: 30,
              },
            }}
            loop={true}
            className="product-swiper"
          >
            {productImages.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative h-64 bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow group">
                  <Image
                    src={image}
                    alt={`제품 ${index + 1}`}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <button className="swiper-button-prev-custom absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full w-12 h-12 shadow-lg flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button className="swiper-button-next-custom absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full w-12 h-12 shadow-lg flex items-center justify-center text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Custom Pagination */}
          <div className="swiper-pagination-custom flex justify-center mt-8 space-x-2"></div>
        </div>
      </div>
    </section>
  )
}
