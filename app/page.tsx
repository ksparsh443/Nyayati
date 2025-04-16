import { HeroSection } from "@/components/hero-section"
import { ServiceCards } from "@/components/service-cards"
import { FeaturesSection } from "@/components/features-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"

export default function Home() {
  return (
    <div className="flex flex-col gap-16 pb-16">
      <HeroSection />
      <ServiceCards />
      <FeaturesSection />
      <TestimonialsSection />
      <CTASection />
    </div>
  )
}

