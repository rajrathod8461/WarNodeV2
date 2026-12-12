import { notFound } from "next/navigation"
import GameServerListWrapper from "../../components/games/GameServerListWrapper"
import FeaturesSection from "../../components/FeaturesSection"
import LocationsSection from "../../components/LocationsSection"
import WallOfLove from "../../components/WallOfLove"
import FAQSection from "../../components/FAQSection"
import Footer from "../../components/Footer"
import Navbar from "../../components/Navbar"
import PanelShowcase from "../../components/PanelShowcase"
import ServiceOverviewSection from "../../components/seo/ServiceOverviewSection"
import gamesConfig from "../../config/sections/games.json"
import { buildPageMetadata, pageSeo, type PageSeoKey } from "../../lib/seo"
import { siteMetadata } from "../../lib/site-metadata"

const GAME_SLUGS = ["minecraft", "cs2", "rust", "palworld", "fivem", "hytale"] as const
type GameSlug = (typeof GAME_SLUGS)[number]

function isGameSlug(value: string): value is GameSlug {
  return (GAME_SLUGS as readonly string[]).includes(value)
}

export function generateStaticParams() {
  return GAME_SLUGS.map((game) => ({ game }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ game: string }>
}) {
  const { game } = await params
  if (!isGameSlug(game)) {
    return {}
  }
  return buildPageMetadata(pageSeo[game])
}

export default async function GameDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ game: string }>
  searchParams?: Promise<{ location?: string; plan?: string }>
}) {
  const { game } = await params
  if (!isGameSlug(game)) {
    notFound()
  }

  const query = searchParams ? await searchParams : {}
  const gameEntry = gamesConfig.games.find((g) => g.id === game)
  const seo = pageSeo[game as Exclude<PageSeoKey, "home">]

  const allPlans = gameEntry
    ? Object.values(gameEntry.plans).flat()
    : []
  const prices = allPlans
    .map((p) => p.prices?.INR)
    .filter((v): v is number => typeof v === "number")
  const lowPrice = prices.length ? Math.min(...prices) : undefined
  const highPrice = prices.length ? Math.max(...prices) : undefined

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteMetadata.url}/games/${game}#service`,
    name: `${gameEntry?.name ?? game} Server Hosting India`,
    serviceType: "Game Server Hosting",
    url: `${siteMetadata.url}/games/${game}`,
    description: seo.description,
    provider: { "@id": `${siteMetadata.url}/#organization` },
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "Singapore" },
    ],
    termsOfService: `${siteMetadata.url}/terms`,
    ...(lowPrice !== undefined && highPrice !== undefined
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: String(lowPrice),
            highPrice: String(highPrice),
            offerCount: allPlans.length,
          },
        }
      : {}),
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteMetadata.url },
      { "@type": "ListItem", position: 2, name: "Game Servers", item: `${siteMetadata.url}/games` },
      { "@type": "ListItem", position: 3, name: gameEntry?.name ?? game, item: `${siteMetadata.url}/games/${game}` },
    ],
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0b0f] transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <GameServerListWrapper
          initialGame={game}
          initialLocation={query.location}
          initialPlan={query.plan}
          usePathRouting
        />
        <FeaturesSection />
        <PanelShowcase />
        <LocationsSection />
        <WallOfLove />
        <FAQSection />
        <ServiceOverviewSection pageKey={game} />
      </main>
      <Footer />
    </div>
  )
}
