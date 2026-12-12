import WebHostingPricingSection from '../components/webhosting/WebHostingPricingSection';
import WebHostingTechStack from '../components/webhosting/WebHostingTechStack';
import FeaturesSection from "../components/FeaturesSection"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar";
import LocationsSection from '../components/LocationsSection';
import DatabaseUpsellBanner from '../components/DatabaseUpsellBanner';
import ServiceOverviewSection from '../components/seo/ServiceOverviewSection';

export default function WebHostingPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] transition-colors duration-300">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <WebHostingPricingSection />
        <WebHostingTechStack />
        <DatabaseUpsellBanner />
        <FeaturesSection />
        <LocationsSection />
        <ServiceOverviewSection pageKey="webHosting" />
      </main>
      <Footer />
    </div>
  );
}
