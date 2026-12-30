import HeroSection from "../components/HeroSection"
import SocialProofStrip from "../components/SocialProofStrip"
import ServicesSection from "../components/ServicesSection"
import WorkSection from "../components/work/WorkSection"
import CTASection from "../components/CTASection"

export default function Home() {
  return (
    <main className="pt-16">
      <HeroSection />
      <SocialProofStrip />
      <ServicesSection />
      <WorkSection />
      <CTASection />
    </main>
  )
}
