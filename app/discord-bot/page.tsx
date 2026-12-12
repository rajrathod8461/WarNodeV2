import DiscordPricingSection from '../components/discord/DiscordPricingSection';
import DiscordLanguagesStack from '../components/discord/DiscordLanguagesStack';
import FeaturesSection from "../components/FeaturesSection"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar";
import LocationsSection from '../components/LocationsSection';
import DatabaseUpsellBanner from '../components/DatabaseUpsellBanner';
import ServiceOverviewSection from '../components/seo/ServiceOverviewSection';

export default function DiscordPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] transition-colors duration-300">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <DiscordPricingSection />
        <DiscordLanguagesStack />
        <DatabaseUpsellBanner />
        <FeaturesSection />
        <LocationsSection />
        <ServiceOverviewSection pageKey="discordBot" />
      </main>
      <Footer />
    </div>
  );
}
