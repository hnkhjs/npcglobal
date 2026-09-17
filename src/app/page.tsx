import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import ProductSlider from '@/components/ProductSlider'
import ProductShowcaseSection from '@/components/ProductShowcaseSection'
import CompanyVideo from '@/components/CompanyVideo'
import ProcessSection from '@/components/ProcessSection'
import CTABannerSection from '@/components/CTABannerSection'
import BrochureSection from '@/components/BrochureSection'
import ContactSection from '@/components/ContactSection'
import VisitUsSection from '@/components/VisitUsSection'

export default function Home() {
  return (
    <>
      <div style={{ marginTop: '-88px' }}>
        <HeroSection />
      </div>
      <CompanyVideo title="NPC GLOBAL" subtitle="엔피씨글로벌의 물류 솔루션을 소개합니다" />
      <ServicesSection />
      <ProductSlider />
      <ProductShowcaseSection />
      <ProcessSection />
      <CTABannerSection />
      <BrochureSection />
      <ContactSection />
      <VisitUsSection />
    </>
  )
}
