"use client"

import Navbar from "../Navbar"
import VDSPricingSection from "./VDSPricingSection"
import OSSelectionSection from "../vps/OSSelectionSection"
import FeaturesSection from "../FeaturesSection"
import FAQSection from "../FAQSection"
import PanelShowcase from "../PanelShowcase"
import ServiceOverviewSection from "../seo/ServiceOverviewSection"
import Footer from "../Footer"

export default function DedicatedPageClient() {
  return (
    <div className="min-h-screen bg-gray-50 transition-colors duration-300 dark:bg-[#0a0b0f]">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <VDSPricingSection />
        <OSSelectionSection />
        <FeaturesSection />
        <FAQSection />
        <PanelShowcase />
        <ServiceOverviewSection pageKey="dedicated" />
      </main>
      <Footer />
    </div>
  )
}
