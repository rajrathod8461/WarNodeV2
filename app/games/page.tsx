import GameServerListWrapper from '../components/games/GameServerListWrapper'
import FeaturesSection from "../components/FeaturesSection"
import LocationsSection from "../components/LocationsSection"
import WallOfLove from "../components/WallOfLove"
import FAQSection from "../components/FAQSection"
import Footer from "../components/Footer"
import Navbar from "../components/Navbar"
import PanelShowcase from "../components/PanelShowcase"
import ServiceOverviewSection from "../components/seo/ServiceOverviewSection"
import { buildPageMetadata, pageSeo } from "../lib/seo"

export const metadata = buildPageMetadata(pageSeo.games)

type GamesPageProps = {
  searchParams?: Promise<{ game?: string; location?: string; plan?: string }>
}

export default async function GamesPage({ searchParams }: GamesPageProps) {
  const params = searchParams ? await searchParams : {}
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] transition-colors duration-300">
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <GameServerListWrapper
          initialGame={params.game}
          initialLocation={params.location}
          initialPlan={params.plan}
        />
        <FeaturesSection />
        <PanelShowcase />
        <LocationsSection />
        <WallOfLove />
        <FAQSection />
        <ServiceOverviewSection pageKey="games" />
      </main>
      <Footer />
    </div>
  )
}
