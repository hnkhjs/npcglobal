import Image from 'next/image'
import Link from 'next/link'

export default function ServicesSection() {
  const services = [
    {
      title: '파렛트',
      description: '자동화창고 및 물류시스템용 고품질 파렛트',
      image: '/images/products/bg-product-biz-info-02.jpg',
      link: '/products/pallet',
    },
    {
      title: '컨테이너',
      description: '다양한 크기와 용도의 보관 및 운반용 컨테이너',
      image: '/images/products/bg-product-biz-info-01.jpg',
      link: '/products/container',
    },
    {
      title: '체어 & 데스크',
      description: '청결함과 인체공학적 설계를 통한 펀안함을 제시하는 체어 & 데스크',
      image: '/images/products/bg-product-biz-info-03.jpg',
      link: '/products/chair-table',
    },
    {
      title: '환경제품',
      description: '다양한 규격의 음식물 쓰레기통',
      image: '/images/products/bg-product-biz-info-05.jpg',
      link: '/products/clean-system',
    },
  ]

  return (
    <section className="py-20 bg-theme-secondary">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary">주요 제품</h2>
          <p className="mt-4 text-lg text-theme-muted">
            고객의 다양한 물류 환경에 최적화된 제품을 제공합니다
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.link}
              className="group relative h-80 md:h-96 rounded-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20 group-hover:from-black/90 group-hover:via-black/50 group-hover:to-black/30 transition-all duration-300" />
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col justify-end p-6 text-white">
                <h3 className="text-xl font-bold mb-2 group-hover:text-theme-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-200 group-hover:text-white transition-colors">
                  {service.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
