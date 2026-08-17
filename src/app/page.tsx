import { HeroSection } from "@/components/sections/hero-section"
import { ArchitectureSection } from "@/components/sections/architecture-section"
import { AgentsSection } from "@/components/sections/agents-section"
import { PhilosophySection } from "@/components/sections/philosophy-section"
import { FooterSection } from "@/components/sections/footer-section"

export default function Home() {
  return (
    <>
      <HeroSection />
      <ArchitectureSection />
      <AgentsSection />
      <PhilosophySection />
      <FooterSection />
    </>
  )
}
