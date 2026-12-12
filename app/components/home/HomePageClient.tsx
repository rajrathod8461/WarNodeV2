"use client"

import dynamic from "next/dynamic"
import HeroSection from "../HeroSection"
import FeaturesSection from "../FeaturesSection"
import PricingSection from "../PricingSection"
import Navbar from "../Navbar"
import ServiceOverviewSection from "../seo/ServiceOverviewSection"
import Footer from "../Footer"

const LocationsSection = dynamic(() => import("../LocationsSection"), { ssr: true })
const PanelShowcase = dynamic(() => import("../PanelShowcase"), { ssr: true })
const WallOfLove = dynamic(() => import("../WallOfLove"), { ssr: true })
const FAQSection = dynamic(() => import("../FAQSection"), { ssr: true })

export default function HomePageClient() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] transition-colors duration-300">
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <LocationsSection />
      <PanelShowcase />
      <WallOfLove />
      <FAQSection />
      <ServiceOverviewSection pageKey="home" />
      <Footer />
    </div>
  )
}
