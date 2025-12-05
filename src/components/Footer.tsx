import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-theme-primary text-gray-300">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <p className="text-2xl font-extrabold mb-4">엔피씨글로벌(주)</p>
            <p className="text-sm">
            물류시스템 표준을 높이다
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-theme-accent transition-colors">
                  홈
                </Link>
              </li>
              <li>
                <Link href="/business" className="hover:text-blue-400 transition-colors">
                  사업내용
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">
                  회사소개
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact</h3>
            <div className="space-y-2 text-sm">
              <p>전화: <a href="tel:051-972-5081" className="hover:text-theme-accent">051-972-5081</a></p>
              <p>팩스: 051-972-5082</p>
              <p>이메일: <a href="mailto:jhchoi@npcglobal.co.kr" className="hover:text-theme-accent">jhchoi@npcglobal.co.kr</a></p>
              <p>주소: 부산광역시 강서구 공항로 1409번길 42(대저1동)</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} 엔피씨글로벌(주). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
