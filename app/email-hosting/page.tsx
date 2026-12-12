import EmailPricingSection from '../components/email/EmailPricingSection'
import Footer from '../components/Footer'
import Navbar from '../components/Navbar'
import ServiceOverviewSection from '../components/seo/ServiceOverviewSection'

export default function EmailHostingPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] transition-colors duration-300">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <EmailPricingSection />
        <ServiceOverviewSection pageKey="emailHosting" />
      </main>
      <Footer />
    </div>
  )
}
