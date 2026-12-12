"use client"

import FeaturesSection from "../FeaturesSection"
import LocationsSection from "../LocationsSection"
import VPSPricingSectionWrapper from "./VPSPricingSectionWrapper"
import OSSelectionSection from "./OSSelectionSection"
import ServiceOverviewSection from "../seo/ServiceOverviewSection"
import Footer from "../Footer"
import Navbar from "../Navbar"

export default function VPSPageClient({
  initialLocation,
  initialCpu,
}: {
  initialLocation?: string
  initialCpu?: string
}) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] transition-colors duration-300">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <VPSPricingSectionWrapper
          initialLocation={initialLocation}
          initialCpu={initialCpu}
        />
        <OSSelectionSection />
        <FeaturesSection />
        <LocationsSection />
        <ServiceOverviewSection pageKey="vps" />
      </main>
      <Footer />
    </div>
  )
}
