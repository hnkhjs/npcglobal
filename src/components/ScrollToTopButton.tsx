'use client';

import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';

const SCROLL_THRESHOLD = 360;

export default function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const shouldShow = window.scrollY > SCROLL_THRESHOLD;
      setIsVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-theme-accent px-5 py-3 text-white font-bold shadow-lg shadow-theme-accent/40 transition-all duration-200 hover:bg-theme-primary focus:outline-none focus-visible:ring-4 focus-visible:ring-theme-accent/40 ${
        isVisible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
      aria-label="맨 위로 이동"
    >
      <FontAwesomeIcon icon={faArrowUp} className="h-4 w-4" />
      <span>TOP</span>
    </button>
  );
}

