import Image from 'next/image'

export default function HeroSection() {
  return (
    <section className="relative h-[88vh]">
      <div className="absolute inset-0">
        <Image
          src="/images/backgrounds/img-introduce-intro1.jpg"
          alt="엔피씨글로벌(주)"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0"></div>
      </div>
      <div className="relative h-full flex flex-col items-center justify-center">
        <div className="text-center space-y-8 max-w-5xl mx-auto px-4">
          <p
            className="flex items-center justify-center gap-3 md:gap-4 text-2xl md:text-4xl font-bold tracking-wide"
            style={{ color: '#bfa100' }}
          >
            <span className="self-stretch w-[3px] bg-current flex-shrink-0"></span>
            <span>
              신뢰로 쌓아가는 선택의 기준,
              <br className="md:hidden" />
              엔피씨글로벌(주)
            </span>
            <span className="self-stretch w-[3px] bg-current flex-shrink-0"></span>
          </p>
          <div className="flex items-center justify-center">
            <Image
              src="/images/npcglobal_logo_kr.png"
              alt="엔피씨글로벌(주) 로고"
              width="200"
              height="200"
              className="mr-2"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  )
}
