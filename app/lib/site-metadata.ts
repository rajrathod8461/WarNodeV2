const SITE_URL = "https://warnode.cloud"

const PROFESSIONAL_DESCRIPTION =
  "High-performance Minecraft, game server, VPS, dedicated, and web hosting across India, Singapore, and Frankfurt with Gen4 NVMe and WarShield DDoS protection."

export const siteMetadata = {
  url: SITE_URL,
  name: "WarNodes",
  title: "WarNodes – Game, VPS & Cloud Hosting in India",
  ogTitle: "WarNodes – Game, VPS & Cloud Hosting in India",
  siteName: "WarNodes – Game, VPS & Cloud Hosting in India",
  description: PROFESSIONAL_DESCRIPTION,
  ogDescription: PROFESSIONAL_DESCRIPTION,
  themeColor: "#137fec",
  logoPath: "/meta/Logo.png",
  logoUrl: `${SITE_URL}/meta/Logo.png`,
  ogImage: {
    url: `${SITE_URL}/meta/Logo.png`,
    width: 1080,
    height: 1080,
    alt: "WarNodes Logo",
    type: "image/png" as const,
  },
}
