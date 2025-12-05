'use client'

export default function VisitUsSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary">찾아오시는 길</h2>
          <p className="mt-3 text-theme-muted">부산광역시 강서구 공항로 1409번길 42 (대저1동)</p>
        </div>
        <div className="w-full h-[450px] rounded-2xl overflow-hidden shadow-xl border border-gray-200">
          <iframe
            title="엔피씨글로벌 위치"
            src="https://maps.google.com/maps?q=%EB%B6%80%EC%82%B0%EA%B4%91%EC%97%AD%EC%8B%9C%20%EA%B0%95%EC%84%9C%EA%B5%AC%20%EA%B3%B5%ED%95%AD%EB%A1%9C%201409%EB%B2%88%EA%B8%B8%2042&t=&z=15&ie=UTF8&iwloc=B&output=embed&hl=ko"
            className="w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
