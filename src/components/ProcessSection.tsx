import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faComments, faLightbulb, faTruck, faHeadset } from '@fortawesome/free-solid-svg-icons'

export default function ProcessSection() {
  return (
    <section className="py-20 bg-theme-secondary">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary">서비스 프로세스</h2>
          <p className="mt-4 text-lg text-theme-muted">고객 맞춤 물류 솔루션 제공 과정</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
            <div className="mb-4">
              <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faComments} className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2 text-theme-primary">1. 상담</h4>
              <p className="text-theme-muted">물류환경 분석 및 요구사항 파악</p>
            </div>
          </div>
          <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
            <div className="mb-4">
              <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faLightbulb} className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2 text-theme-primary">2. 제안</h4>
              <p className="text-theme-muted">맞춤형 제품 솔루션 제안</p>
            </div>
          </div>
          <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
            <div className="mb-4">
              <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faTruck} className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2 text-theme-primary">3. 공급</h4>
              <p className="text-theme-muted">신속하고 안전한 제품 공급</p>
            </div>
          </div>
          <div className="p-6 bg-white rounded-lg border border-gray-200 hover:shadow-lg transition-shadow text-center">
            <div className="mb-4">
              <div className="w-16 h-16 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <FontAwesomeIcon icon={faHeadset} className="h-8 w-8 text-white" />
              </div>
              <h4 className="font-semibold mb-2 text-theme-primary">4. 사후관리</h4>
              <p className="text-theme-muted">지속적인 관리 및 추가 지원</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
