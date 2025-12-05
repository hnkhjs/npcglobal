import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import ProductSlider from '@/components/ProductSlider'
import ProductShowcaseSection from '@/components/ProductShowcaseSection'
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
