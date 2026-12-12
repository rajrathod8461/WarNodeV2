import type { ReactNode } from "react"
import { buildPageMetadata, buildServicePageSchemas, pageSeo } from "../lib/seo"
import discordConfig from "../config/sections/discord.json"

export const metadata = buildPageMetadata(pageSeo.discordBot)

export default function DiscordBotLayout({ children }: { children: ReactNode }) {
  const plans = discordConfig.plans.standard
  const prices = plans.map((p) => p.prices.INR)
  const schema = buildServicePageSchemas({
    path: "/discord-bot",
    name: pageSeo.discordBot.title,
    serviceType: "Discord Bot Hosting",
    description: pageSeo.discordBot.description,
    breadcrumbName: "Discord Bot Hosting",
    areaServed: ["India", "Singapore"],
    lowPrice: Math.min(...prices),
    highPrice: Math.max(...prices),
    offerCount: plans.length,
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
