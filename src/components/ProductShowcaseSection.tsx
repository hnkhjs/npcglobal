import Image from 'next/image'
import Link from 'next/link'

export default function ProductShowcaseSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary">제품소개</h2>
          <p className="text-lg text-theme-secondary">PRODUCT CATEGORY</p>
          <p className="mt-4 text-lg text-theme-muted">엔피씨글로벌의 다양한 물류 솔루션 제품들</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Link href="/products/container" className="group">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <Image
                src="/images/products/container/container-01.jpg"
                alt="컨테이너"
                fill
                className="object-contain group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 px-3 py-2 rounded-lg flex items-center shadow-md">
                  <Image
                    src="/images/npcglobal_logo_kr.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg text-theme-primary">컨테이너</h3>
              <p className="text-sm text-theme-muted">Container</p>
            </div>
          </Link>
          <Link href="/products/chair-table" className="group">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <Image
                src="/images/products/chair-table/chair-ngc-500.jpg"
                alt="체어 & 테이블"
                fill
                className="object-contain group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 px-3 py-2 rounded-lg flex items-center shadow-md">
                  <Image
                    src="/images/npcglobal_logo_kr.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg text-theme-primary">체어 & 테이블</h3>
              <p className="text-sm text-theme-muted">Chair & Table</p>
            </div>
          </Link>
          <Link href="/products/clean-system" className="group">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <Image
                src="/images/products/clean/clean-nwb-25.jpg"
                alt="환경"
                fill
                className="object-contain group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 px-3 py-2 rounded-lg flex items-center shadow-md">
                  <Image
                    src="/images/npcglobal_logo_kr.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg text-theme-primary">환경</h3>
              <p className="text-sm text-theme-muted">Clean System</p>
            </div>
          </Link>
          <Link href="/products/reverse-tap" className="group">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <Image
                src="/images/products/reversetap/reversetap-01.jpg"
                alt="리버스탭"
                fill
                className="object-contain group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 px-3 py-2 rounded-lg flex items-center shadow-md">
                  <Image
                    src="/images/npcglobal_logo_kr.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg text-theme-primary">리버스탭</h3>
              <p className="text-sm text-theme-muted">ReverseTap</p>
            </div>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-6">
          <Link href="/products/pallet" className="group">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <Image
                src="/images/products/pallet/pallet-ho4-100-100e-3.jpg"
                alt="파렛트"
                fill
                className="object-contain group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 px-3 py-2 rounded-lg flex items-center shadow-md">
                  <Image
                    src="/images/npcglobal_logo_kr.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg text-theme-primary">파렛트</h3>
              <p className="text-sm text-theme-muted">Pallet</p>
            </div>
          </Link>
          <Link href="/products/corrugated-sheet" className="group">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <Image
                src="/images/products/corrugated/corrugated-atype.jpg"
                alt="단프라"
                fill
                className="object-contain group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 px-3 py-2 rounded-lg flex items-center shadow-md">
                  <Image
                    src="/images/npcglobal_logo_kr.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg text-theme-primary">단프라</h3>
              <p className="text-sm text-theme-muted">Corrugated Plastic Sheet</p>
            </div>
          </Link>
          <Link href="/products/vacuum-forming" className="group">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <Image
                src="/images/products/vacuum-forming/vacuum-forming-img02.jpg"
                alt="진공성형"
                fill
                className="object-contain group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 px-3 py-2 rounded-lg flex items-center shadow-md">
                  <Image
                    src="/images/npcglobal_logo_kr.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg text-theme-primary">진공성형</h3>
              <p className="text-sm text-theme-muted">Vacuum Forming</p>
            </div>
          </Link>
          <Link href="/products/packing-materials" className="group">
            <div className="relative h-64 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
              <Image
                src="/images/products/packing/packing-img01.jpg"
                alt="포장용품"
                fill
                className="object-contain group-hover:scale-105 transition-transform"
              />
              <div className="absolute top-4 right-4">
                <div className="bg-white/90 px-3 py-2 rounded-lg flex items-center shadow-md">
                  <Image
                    src="/images/npcglobal_logo_kr.png"
                    alt="엔피씨글로벌 로고"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg text-theme-primary">포장용품</h3>
              <p className="text-sm text-theme-muted">Packing Materials</p>
            </div>
          </Link>
        </div>
      </div>
    </section>
  )
}
