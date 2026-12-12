import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import LocationsSection from '../components/LocationsSection'
import FeaturesSection from '../components/FeaturesSection'
import ServiceOverviewSection from '../components/seo/ServiceOverviewSection'
import { buildBreadcrumbSchema, buildPageMetadata, pageSeo } from '../lib/seo'

export const metadata = buildPageMetadata(pageSeo.locations)

export default function LocationsPage() {
  const schema = buildBreadcrumbSchema([{ name: 'Server Locations', path: '/locations' }])
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="pt-20">
        <LocationsSection headingTag="h1" />
        <FeaturesSection />
        <ServiceOverviewSection pageKey="locations" />
      </main>
      <Footer />
    </div>
  )
}
