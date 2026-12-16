import { FinalCtaSection } from '../components/FinalCtaSection'
import { Footer } from '../components/Footer'
import { HeroSection } from '../components/HeroSection'
import { ProductDetailsSection } from '../components/ProductDetailsSection'
import { ScrollSequence } from '../components/ScrollSequence'
import { TechnologySection } from '../components/TechnologySection'

export function HomePage() {
  return (
    <main className="bg-[#040507] text-white">
      <HeroSection />
      <ScrollSequence />
      <TechnologySection />
      <ProductDetailsSection />
      <FinalCtaSection />
      <Footer />
    </main>
  )
}
