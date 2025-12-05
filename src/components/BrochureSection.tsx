import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faDownload } from '@fortawesome/free-solid-svg-icons'

export default function BrochureSection() {
  return (
    <section className="py-20 bg-gradient-to-r from-theme-primary to-theme-accent">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-theme-primary mb-4">
              엔피씨글로벌 브로슈어
            </h2>
            <p className="text-lg text-theme-muted mb-8">
              엔피씨글로벌의 제품과 서비스를 한눈에 확인하실 수 있는 브로슈어를 다운로드하세요.
            </p>
            <a
              href="/files/npcbrochure.pdf"
              download="npcbrochure.pdf"
              className="inline-flex items-center px-8 py-4 bg-theme-accent text-white rounded-lg hover:bg-theme-primary transition-all duration-300 shadow-lg hover:shadow-xl font-bold text-lg"
            >
              <FontAwesomeIcon icon={faDownload} className="mr-3 h-5 w-5" />
              브로슈어 다운로드
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

