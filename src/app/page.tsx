import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import ProductSlider from '@/components/ProductSlider'
import ProductShowcaseSection from '@/components/ProductShowcaseSection'
import ProcessSection from '@/components/ProcessSection'
import CTABannerSection from '@/components/CTABannerSection'
import ContactSection from '@/components/ContactSection'
import VisitUsSection from '@/components/VisitUsSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <ProductSlider />
      <ProductShowcaseSection />
      <ProcessSection />
      <CTABannerSection />
      <ContactSection />
      <VisitUsSection />
    </>
  )
}
