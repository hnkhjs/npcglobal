import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <p className="text-2xl font-extrabold mb-4">hnkcreate</p>
            <p className="text-sm">
              디자인이 돋보이는 웹사이트 제작 전문회사
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">
                  홈
                </Link>
              </li>
              <li>
                <Link href="/business" className="hover:text-blue-400 transition-colors">
                  서비스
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
              <p>문의: <a href="mailto:hello@hnkcreate.com" className="hover:text-blue-400">hello@hnkcreate.com</a></p>
              <p>웹사이트: <a href="https://hnkcreate.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400">hnkcreate.com</a></p>
              <p>대표: 한종수</p>
              <p>주소: 부산광역시 부산진구 성지곡로 21, 703호</p>
              <p>사업자등록번호: 255-17-02488</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} hnkcreate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
