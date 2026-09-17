'use client'

import { useRef, useState } from 'react'

interface CompanyVideoProps {
  /**
   * Optional heading block shown above the video. When omitted the section
   * renders just the player so it can sit under a hero without a title.
   */
  title?: string
  subtitle?: string
  backgroundColor?: string
}

export default function CompanyVideo({
  title,
  subtitle,
  backgroundColor = 'bg-white',
}: CompanyVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(true)

  const syncState = () => {
    const video = videoRef.current
    if (video) setPlaying(!video.paused)
  }

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    setPlaying(video.paused)
    if (video.paused) {
      void video.play()
    } else {
      video.pause()
    }
  }

  return (
    <section className={`py-16 ${backgroundColor}`}>
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        {title && (
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-theme-primary">{title}</h2>
            {subtitle && <p className="mt-2 text-lg text-theme-secondary">{subtitle}</p>}
          </div>
        )}
        <div className="relative max-w-5xl mx-auto rounded-xl overflow-hidden shadow-xl group">
          <video
            ref={videoRef}
            className="w-full h-auto bg-black"
            src="/files/npc-video-h264.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onPlay={syncState}
            onPause={syncState}
          />
          <button
            type="button"
            onClick={togglePlay}
            aria-label={playing ? '일시정지' : '재생'}
            className="absolute inset-0 w-full h-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10"
          >
            <span className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
              {playing ? (
                // Pause: two vertical bars
                <svg className="w-7 h-7 text-gray-800" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="7" y="5" width="4" height="14" rx="1" />
                  <rect x="13" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                // Play: right-pointing triangle
                <svg
                  className="w-9 h-9 text-gray-800 ml-1"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M8 5 L8 19 L20 12 L8 5 Z" />
                </svg>
              )}
            </span>
          </button>
        </div>
      </div>
    </section>
  )
}