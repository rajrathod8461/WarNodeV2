import type { ReactNode } from "react"
import { buildServicePageSchemas, pageSeo } from "../lib/seo"
import gamesConfig from "../config/sections/games.json"

export default function GamesLayout({ children }: { children: ReactNode }) {
  const allPlans = gamesConfig.games.flatMap((g) => Object.values(g.plans).flat())
  const prices = allPlans
    .map((p) => p.prices?.INR)
    .filter((v): v is number => typeof v === "number")
  const schema = buildServicePageSchemas({
    path: "/games",
    name: pageSeo.games.title,
    serviceType: "Game Server Hosting",
    description: pageSeo.games.description,
    breadcrumbName: "Game Server Hosting",
    areaServed: ["India", "Singapore"],
    lowPrice: Math.min(...prices),
    highPrice: Math.max(...prices),
    offerCount: allPlans.length,
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </>
  )
}
