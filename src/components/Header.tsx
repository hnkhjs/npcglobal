'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faBox, 
  faChair, 
  faBroom, 
  faBeer, 
  faPallet, 
  faLayerGroup, 
  faIndustry, 
  faGift,
  faChevronDown
} from '@fortawesome/free-solid-svg-icons';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isProductsOpen, setIsProductsOpen] = useState(false);
  const [isMobileProductsOpen, setIsMobileProductsOpen] = useState(false);

  return (
    <header className="fixed w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="flex items-center">
              <Image
                src="/images/npcglobal_logo.png"
                alt="엔피씨글로벌(주) 로고"
                width="120"
                height="120"
                className="mr-2"
                priority
              />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-theme-primary hover:text-theme-accent transition-colors font-bold text-lg">
              홈
            </Link>
            
            {/* Products Dropdown */}
            <div
              className="relative group px-2 py-2"
              onMouseEnter={() => setIsProductsOpen(true)}
              onMouseLeave={() => setIsProductsOpen(false)}
            >
              <button
                className="text-theme-primary hover:text-theme-accent transition-colors flex items-center px-3 py-2 rounded-md font-bold text-lg"
              >
                제품소개
                <FontAwesomeIcon icon={faChevronDown} className="ml-1 h-3 w-3" />
              </button>
              
              {/* Dropdown Menu */}
              <div
                className={`absolute top-full left-0 mt-0 min-w-[22rem] bg-white rounded-md shadow-lg border border-gray-200 py-2 z-50 ${
                  isProductsOpen ? 'block' : 'hidden'
                }`}
              >
                <div className="absolute -top-2 left-0 w-full h-2" aria-hidden />
                <Link
                  href="/products/container"
                  className="flex items-center px-4 py-2 text-theme-primary hover:bg-theme-secondary hover:text-theme-accent transition-colors font-bold text-base"
                >
                  <FontAwesomeIcon icon={faBox} className="mr-3 h-4 w-4 text-theme-accent" />
                  상자 (Container)
                </Link>
                <Link
                  href="/products/chair-table"
                  className="flex items-center px-4 py-2 text-theme-primary hover:bg-theme-secondary hover:text-theme-accent transition-colors font-bold text-base"
                >
                  <FontAwesomeIcon icon={faChair} className="mr-3 h-4 w-4 text-theme-accent" />
                  체어 & 테이블 (Chair & Table)
                </Link>
                <Link
                  href="/products/clean-system"
                  className="flex items-center px-4 py-2 text-theme-primary hover:bg-theme-secondary hover:text-theme-accent transition-colors font-bold text-base"
                >
                  <FontAwesomeIcon icon={faBroom} className="mr-3 h-4 w-4 text-theme-accent" />
                  환경 (Clean System)
                </Link>
                <Link
                  href="/products/reverse-tap"
                  className="flex items-center px-4 py-2 text-theme-primary hover:bg-theme-secondary hover:text-theme-accent transition-colors font-bold text-base"
                >
                  <FontAwesomeIcon icon={faBeer} className="mr-3 h-4 w-4 text-theme-accent" />
                  리버스탭 (ReverseTap)
                </Link>
                <Link
                  href="/products/pallet"
                  className="flex items-center px-4 py-2 text-theme-primary hover:bg-theme-secondary hover:text-theme-accent transition-colors font-bold text-base"
                >
                  <FontAwesomeIcon icon={faPallet} className="mr-3 h-4 w-4 text-theme-accent" />
                  파렛트 (Pallet)
                </Link>
                <Link
                  href="/products/corrugated-sheet"
                  className="flex items-center px-4 py-2 text-theme-primary hover:bg-theme-secondary hover:text-theme-accent transition-colors font-bold text-base"
                >
                  <FontAwesomeIcon icon={faLayerGroup} className="mr-3 h-4 w-4 text-theme-accent" />
                  단프라 (Corrugated Plastic Sheet)
                </Link>
                <Link
                  href="/products/vacuum-forming"
                  className="flex items-center px-4 py-2 text-theme-primary hover:bg-theme-secondary hover:text-theme-accent transition-colors font-bold text-base"
                >
                  <FontAwesomeIcon icon={faIndustry} className="mr-3 h-4 w-4 text-theme-accent" />
                  진공성형 (Vacuum Forming)
                </Link>
                <Link
                  href="/products/packing-materials"
                  className="flex items-center px-4 py-2 text-theme-primary hover:bg-theme-secondary hover:text-theme-accent transition-colors font-bold text-base"
                >
                  <FontAwesomeIcon icon={faGift} className="mr-3 h-4 w-4 text-theme-accent" />
                  포장용품 (Packing Materials)
                </Link>
              </div>
            </div>
            
            <Link href="/business" className="text-theme-primary hover:text-theme-accent transition-colors font-bold text-lg">
              사업내용
            </Link>
            <Link href="/about" className="text-theme-primary hover:text-theme-accent transition-colors font-bold text-lg">
              회사소개
            </Link>
            <Link href="/#contact" className="inline-flex items-center px-5 py-2.5 rounded-md bg-theme-accent text-white hover:bg-theme-primary transition-colors font-bold text-lg">
              문의하기
            </Link>
          </div>

          {/* Mobile Navigation Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              <svg
                className="h-6 w-6"
                stroke="currentColor"
                fill="none"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white">
            <Link
              href="/"
              className="block px-3 py-3 text-theme-primary hover:text-theme-accent transition-colors font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              홈
            </Link>
            
            {/* Mobile Products Menu */}
            <div>
              <button
                className="flex items-center justify-between w-full px-3 py-3 text-theme-primary hover:text-theme-accent transition-colors font-bold text-lg"
                onClick={() => setIsMobileProductsOpen(!isMobileProductsOpen)}
              >
                <span>제품소개</span>
                <FontAwesomeIcon 
                  icon={faChevronDown} 
                  className={`h-4 w-4 transition-transform ${isMobileProductsOpen ? 'rotate-180' : ''}`}
                />
              </button>
              
              {isMobileProductsOpen && (
                <div className="ml-4 mt-1 space-y-1 min-w-[18rem]">
                  <Link
                    href="/products/container"
                  className="flex items-center px-3 py-3 text-theme-secondary hover:text-theme-accent transition-colors font-semibold text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    <FontAwesomeIcon icon={faBox} className="mr-3 h-3 w-3 text-theme-accent" />
                    상자 (Container)
                  </Link>
                  <Link
                    href="/products/chair-table"
                  className="flex items-center px-3 py-3 text-theme-secondary hover:text-theme-accent transition-colors font-semibold text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    <FontAwesomeIcon icon={faChair} className="mr-3 h-3 w-3 text-theme-accent" />
                    체어 & 테이블
                  </Link>
                  <Link
                    href="/products/clean-system"
                  className="flex items-center px-3 py-3 text-theme-secondary hover:text-theme-accent transition-colors font-semibold text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    <FontAwesomeIcon icon={faBroom} className="mr-3 h-3 w-3 text-theme-accent" />
                    환경 (Clean System)
                  </Link>
                  <Link
                    href="/products/reverse-tap"
                  className="flex items-center px-3 py-3 text-theme-secondary hover:text-theme-accent transition-colors font-semibold text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    <FontAwesomeIcon icon={faBeer} className="mr-3 h-3 w-3 text-theme-accent" />
                    리버스탭
                  </Link>
                  <Link
                    href="/products/pallet"
                  className="flex items-center px-3 py-3 text-theme-secondary hover:text-theme-accent transition-colors font-semibold text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    <FontAwesomeIcon icon={faPallet} className="mr-3 h-3 w-3 text-theme-accent" />
                    파렛트
                  </Link>
                  <Link
                    href="/products/corrugated-sheet"
                  className="flex items-center px-3 py-3 text-theme-secondary hover:text-theme-accent transition-colors font-semibold text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    <FontAwesomeIcon icon={faLayerGroup} className="mr-3 h-3 w-3 text-theme-accent" />
                    단프라
                  </Link>
                  <Link
                    href="/products/vacuum-forming"
                  className="flex items-center px-3 py-3 text-theme-secondary hover:text-theme-accent transition-colors font-semibold text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    <FontAwesomeIcon icon={faIndustry} className="mr-3 h-3 w-3 text-theme-accent" />
                    진공성형
                  </Link>
                  <Link
                    href="/products/packing-materials"
                  className="flex items-center px-3 py-3 text-theme-secondary hover:text-theme-accent transition-colors font-semibold text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    <FontAwesomeIcon icon={faGift} className="mr-3 h-3 w-3 text-theme-accent" />
                    포장용품
                  </Link>
                </div>
              )}
            </div>
            
            <Link
              href="/business"
              className="block px-3 py-3 text-theme-primary hover:text-theme-accent transition-colors font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              사업내용
            </Link>
            <Link
              href="/about"
              className="block px-3 py-3 text-theme-primary hover:text-theme-accent transition-colors font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              회사소개
            </Link>
            <Link
              href="/#contact"
              className="block px-3 py-3 text-theme-primary hover:text-theme-accent transition-colors font-bold text-lg"
              onClick={() => setIsOpen(false)}
            >
              문의하기
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
