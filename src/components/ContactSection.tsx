import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPhone, faFax, faEnvelope, faMapMarkerAlt, faBuilding } from '@fortawesome/free-solid-svg-icons'

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-theme-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-theme-primary">연락처</h2>
          <p className="mt-3 text-theme-muted">맞춤 물류 솔루션에 대한 문의사항이 있으시면 언제든지 연락주세요.</p>
        </div>
        
        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon={faBuilding} className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg text-theme-primary mb-2">엔피씨글로벌(주)</h3>
            <p className="text-theme-muted text-sm">NPC Global Co., Ltd.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon={faMapMarkerAlt} className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg text-theme-primary mb-2">주소</h3>
            <p className="text-theme-muted text-sm">부산광역시 강서구<br/>공항로 1409번길 42<br/>(대저1동)</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon={faPhone} className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg text-theme-primary mb-2">전화</h3>
            <p className="text-theme-muted text-sm mb-2">051-972-5081</p>
            <p className="text-theme-muted text-sm">051-972-5082 (팩스)</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-theme-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <FontAwesomeIcon icon={faEnvelope} className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-semibold text-lg text-theme-primary mb-2">이메일</h3>
            <a href="mailto:jhchoi@npcglobal.co.kr" className="text-theme-accent hover:text-theme-primary transition-colors text-sm">
              jhchoi@npcglobal.co.kr
            </a>
          </div>
        </div>
        
        {/* Quick Contact */}
        <div className="text-center">
          <a href="tel:051-972-5081" className="inline-flex items-center px-8 py-4 rounded-lg bg-theme-accent text-white font-semibold hover:bg-theme-primary transition-colors shadow-lg">
            <FontAwesomeIcon icon={faPhone} className="mr-3 h-5 w-5" />
            지금 바로 전화하기
          </a>
        </div>
      </div>
    </section>
  )
}
