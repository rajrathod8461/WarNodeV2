import Navbar from '../components/Navbar'
import WarShieldPricingSection from '../components/ddos/WarShieldPricingSection'
import FeaturesSection from '../components/FeaturesSection'
import LocationsSection from '../components/LocationsSection'
import ServiceOverviewSection from '../components/seo/ServiceOverviewSection'
import Footer from '../components/Footer'

type DDoSPageProps = {
  searchParams?: Promise<{ location?: string }>
}

export default async function DDoSPage({ searchParams }: DDoSPageProps) {
  const params = searchParams ? await searchParams : {}
  return (
    <div className="min-h-screen bg-gray-50 transition-colors duration-300 dark:bg-[#0a0b0f]">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <WarShieldPricingSection initialLocation={params.location} />
        <FeaturesSection />
        <LocationsSection />
        <ServiceOverviewSection pageKey="warShield" />
      </main>
      <Footer />
    </div>
  )
}
