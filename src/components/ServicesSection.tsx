import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPallet, faBox, faChair, faBroom } from '@fortawesome/free-solid-svg-icons'

export default function ServicesSection() {
  return (
    <section className="py-20 bg-theme-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary">주요 제품</h2>
          <p className="mt-4 text-lg text-theme-muted">고객의 다양한 물류 환경에 최적화된 제품을 제공합니다</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
            <div className="mb-4">
              <FontAwesomeIcon icon={faPallet} className="h-12 w-12 text-theme-accent mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-primary">플라스틱 팰릿</h3>
            <p className="text-theme-muted">내구성과 위생성이 우수한 물류 운반용 팰릿</p>
          </div>
          <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
            <div className="mb-4">
              <FontAwesomeIcon icon={faBox} className="h-12 w-12 text-theme-accent mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-primary">플라스틱 박스</h3>
            <p className="text-theme-muted">다양한 크기와 용도의 보관 및 운반용 박스</p>
          </div>
          <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
            <div className="mb-4">
              <FontAwesomeIcon icon={faChair} className="h-12 w-12 text-theme-accent mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-primary">사무용품</h3>
            <p className="text-theme-muted">의자, 책상 등 사무환경 개선을 위한 가구</p>
          </div>
          <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
            <div className="mb-4">
              <FontAwesomeIcon icon={faBroom} className="h-12 w-12 text-theme-accent mx-auto" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-theme-primary">청소·포장재료</h3>
            <p className="text-theme-muted">청소용품과 포장재료까지 원스톱 공급</p>
          </div>
        </div>
      </div>
    </section>
  )
}
