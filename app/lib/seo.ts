import type { Metadata } from "next"
import { siteMetadata } from "./site-metadata"

type PageSeo = {
  title: string
  description: string
  path: string
  body?: string
}

export const pageSeo = {
  home: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    path: "/",
    body: "WarNodes provides KVM virtual private servers, bare-metal dedicated servers, LiteSpeed web hosting, managed databases, business email, and low-latency game server hosting across Mumbai, Delhi, Hyderabad, Singapore, Dubai, Frankfurt, and Washington DC. Powered by high-clock AMD EPYC and Intel Xeon CPUs with Gen4 NVMe storage, every deployment includes instant provisioning within 60 seconds, network-level WarShield DDoS mitigation, and transparent INR, USD, and EUR billing via UPI, cards, net banking, and cryptocurrency. Gamers run Minecraft, Counter-Strike 2, Rust, Palworld, FiveM, and Hytale with 1-click modpack installers and sub-20ms domestic latency, while developers scale Linux or Windows VMs, PostgreSQL/MySQL/MongoDB/Redis databases, and always-on Discord bot runtimes through one unified control portal and 24/7 Discord and ticket support.",
  },
  vps: {
    title: "VPS Hosting – AMD EPYC & Intel Xeon",
    description:
      "High-performance AMD EPYC and Intel Xeon VPS servers with Gen4 NVMe storage, full root access, and reliable uptime across India and Singapore.",
    body: "WarNodes delivers KVM Type-1 virtual private servers powered by AMD EPYC and Intel Xeon processors with Gen4 NVMe storage across Mumbai, Delhi, Hyderabad, Singapore, and Frankfurt starting at ₹90/month. Each VPS includes full root SSH or RDP access, automated Linux and Windows OS templates (Ubuntu, Debian, AlmaLinux, Rocky Linux, Windows Server), unmetered transfer tiers, and network-level WarShield DDoS protection. Engineering teams and startups rely on WarNodes India VPS nodes for sub-30ms domestic latency across major Indian ISPs, predictable compute isolation without noisy-neighbor throttling, and instant UPI, card, or crypto billing through portal.warnode.cloud—supporting Docker containers, CI/CD runners, self-hosted APIs, and custom game relays with zero downtime upgrades.",
    path: "/vps",
  },
  webHosting: {
    title: "Web Hosting – LiteSpeed NVMe Hosting",
    description:
      "Fast NVMe-powered web hosting with LiteSpeed, free SSL certificates, daily backups, one-click apps, and optimized performance for Indian developers.",
    body: "WarNodes LiteSpeed NVMe web hosting combines PCIe Gen4 SSD storage, free Let's Encrypt SSL certificates, automated daily backups, and one-click installers for WordPress, Laravel, PHP, Node.js, and static websites starting from ₹30/month (plus a free starter Coal tier). HTTP/3 QUIC support and server-level LiteSpeed caching minimize TTFB for Indian and global visitors, while integrated malware scanning, Webmail accounts, and one-click staging keep production sites resilient. Developers manage DNS records, cron jobs, PHP versions, and databases from a streamlined hosting control panel with UPI and INR billing, free migrations via ticket support, and 99.9% uptime SLA targets.",
    path: "/web-hosting",
  },
  games: {
    title: "Game Server Hosting India – Minecraft, Rust & CS2",
    description:
      "Low-latency game server hosting in India & Singapore for Minecraft, Rust, Palworld, FiveM, CS2, and Hytale with instant setup, NVMe SSDs, and DDoS defense.",
    body: "WarNodes provides instant-provisioned game server hosting across Mumbai, Delhi, and Singapore on high-frequency Intel Xeon and AMD EPYC hardware with Gen4 NVMe SSDs and always-on WarShield DDoS mitigation. Players deploy dedicated servers for Minecraft (Java and Bedrock crossplay via GeyserMC), Counter-Strike 2, Rust, Palworld, GTA V FiveM, and Hytale within 60 seconds using our customized Pterodactyl control panel. Every plan features a free warnode.cloud subdomain, 1-click CurseForge/Modrinth modpack and Oxide/SourceMod installers, full SFTP and web file manager access, automated off-site backups, free managed MySQL databases for plugins, and responsive 24/7 Discord and ticket support with UPI billing.",
    path: "/games",
  },
  minecraft: {
    title: "Minecraft Server Hosting India – From ₹35/GB",
    description:
      "High-performance Minecraft hosting in Mumbai & Delhi from ₹35/GB (₹59/mo) with Pterodactyl panel, 1-click modpacks, Gen4 NVMe, and WarShield DDoS defense.",
    body: "WarNodes Minecraft server hosting in Mumbai and Delhi starts at ₹59/month for 2 GB RAM (approx. ₹35/GB on higher tiers) with direct ISP peering delivering 5–20ms ping across India. Every server runs on Intel Xeon or AMD EPYC processors with Gen4 NVMe storage and supports Paper, Purpur, Spigot, Vanilla, Forge, Fabric, NeoForge, Velocity, and GeyserMC Java/Bedrock crossplay out of the box. Manage 1-click CurseForge and Modrinth modpacks, schedule automated backups, create a free warnode.cloud subdomain, and connect LuckPerms or CoreProtect to your included MySQL database via our Pterodactyl panel—backed by WarShield L4/L7 Minecraft protocol protection and 24-hour refund eligibility.",
    path: "/games/minecraft",
  },
  cs2: {
    title: "CS2 Server Hosting India – Low Ping ₹179/mo",
    description:
      "Low-ping Counter-Strike 2 hosting in India & Singapore from ₹179/mo with high-clock CPUs, SourceMod, Workshop maps, and WarShield DDoS protection.",
    body: "WarNodes Counter-Strike 2 server hosting delivers consistent sub-tick performance and low domestic ping across Mumbai, Delhi, and Singapore starting at ₹179/month. Built on high single-core clock processors and Gen4 NVMe drives, our CS2 nodes prevent var/sv spikes during 5v5 scrims, Retakes, Surf, KZ, and 64-slot community matches. Each deployment includes full CounterStrikeSharp, Metamod:Source, and Steam Workshop map collection support, streamlined GSLT token configuration, fast SFTP access, automated backups, and UDP-aware WarShield DDoS scrubbing so competitive matches and public hubs stay responsive under flood attempts.",
    path: "/games/cs2",
  },
  rust: {
    title: "Rust Server Hosting India – Wipe Manager ₹399/mo",
    description:
      "High-FPS Rust server hosting in India from ₹399/mo with automated wipe scheduling, 1-click Oxide/uMod plugins, Gen4 NVMe storage, and WarShield DDoS defense.",
    body: "WarNodes Rust server hosting provides high single-thread compute and Gen4 NVMe asset streaming across India and Singapore starting at ₹399/month. Map generation, high entity counts, and Oxide/uMod or Carbon plugin workloads stay smooth without rubber-banding, while our integrated Pterodactyl panel streamlines map seed selection, custom map URLs, automated monthly/bi-weekly wipe schedules, RCON management, and scheduled restarts. Every Rust plan includes free WarShield L4/L7 UDP attack filtering, instant 60-second deployment after UPI or card checkout, automated off-site backups, and expert ticket support for wipe-day optimization.",
    path: "/games/rust",
  },
  palworld: {
    title: "Palworld Server Hosting India – Dedicated ₹299/mo",
    description:
      "Dedicated Palworld hosting in India from ₹299/mo with 8 GB to 48 GB RAM tiers, automated world saves, 1-click backups, and WarShield DDoS protection.",
    body: "WarNodes Palworld server hosting starts at ₹299/month and scales cleanly from 8 GB to 48 GB RAM tiers built specifically for Palworld's memory and base-simulation demands. Hosted in Mumbai, Delhi, Hyderabad, and Singapore with Gen4 NVMe drives, our nodes keep multiplayer co-op and dedicated guild worlds online 24/7 without host-PC battery drain or disconnects. Configure PalWorldSettings.ini visually, enable automated scheduled backups and restarts to prevent save corruption, invite friends with a clean server address, and stay protected behind WarShield DDoS mitigation with instant deployment and UPI checkout.",
    path: "/games/palworld",
  },
  fivem: {
    title: "FiveM Server Hosting India – txAdmin ₹149/mo",
    description:
      "GTA V FiveM roleplay hosting in India from ₹149/mo with pre-installed txAdmin panel, free MySQL database, custom frameworks, and WarShield DDoS protection.",
    body: "WarNodes FiveM server hosting in India starts at ₹149/month with pre-installed txAdmin management, OneSync compatibility, Cfx.re artifact switching, and a free managed MySQL database for ESX, QBCore, Qbox, or custom RP frameworks. High-frequency processors and Gen4 NVMe SSDs keep heavy MLO interiors, custom vehicles, and player inventories fast across Indian ISPs. Every FiveM instance deploys automatically in under 60 seconds with full SFTP access, real-time console monitoring, automated database backups, and network-level WarShield protection tailored to absorb UDP connection floods.",
    path: "/games/fivem",
  },
  hytale: {
    title: "Hytale Server Hosting India – From ₹160/mo",
    description:
      "Dedicated Hytale server hosting across India and Singapore from ₹160/mo with Gen4 NVMe storage, instant provisioning, automated backups, and DDoS defense.",
    body: "WarNodes Hytale server hosting offers dedicated compute in India and Singapore starting at ₹160/month with instant provisioning, Gen4 NVMe storage, high single-core clock speeds, and WarShield DDoS mitigation. Server owners manage world saves, custom mods, console logs, and user permissions from our unified web control panel without manual SSH setup, backed by automated off-site backups, instant INR/UPI billing, and upgradable RAM and CPU tiers as communities grow.",
    path: "/games/hytale",
  },
  discordBot: {
    title: "Discord Bot Hosting India – 24/7 Uptime ₹15/mo",
    description:
      "Keep Discord bots online 24/7 from ₹15/mo on Gen4 NVMe storage with Node.js, Python, Java, and Go runtime support, automated restarts, and DDoS protection.",
    body: "WarNodes Discord bot hosting starts at ₹15/month with always-on 24/7 uptime, Gen4 NVMe SSDs, and pre-configured runtimes for Node.js, Python, Java, Go, Rust, Deno, and TypeScript. Deploy moderation, music, ticket, or economy bots straight from Git repositories or via SFTP upload without renting a full VPS, using live console inspection, automated crash restarts, and complimentary database add-on options. All bot instances sit behind network-level DDoS protection and integrate cleanly with WarNodes MySQL, PostgreSQL, MongoDB, or Redis hosting.",
    path: "/discord-bot",
  },
  databaseHosting: {
    title: "Managed Database Hosting India – MySQL & Redis",
    description:
      "Deploy managed MySQL, PostgreSQL, MongoDB, and Redis on Gen4 NVMe storage from ₹39/mo with automated backups, unmetered traffic, and 99.9% uptime.",
    body: "WarNodes managed database hosting starts at ₹39/month across MySQL, MariaDB, PostgreSQL, MongoDB, Redis, Valkey, SQLite, Memcached, CouchDB, Cassandra, ClickHouse, Elasticsearch, InfluxDB, Neo4j, RabbitMQ, and KeyDB. Running on Gen4 NVMe RAID arrays with unmetered internal/external bandwidth options and network-level DDoS filtering, each standalone database instance connects securely to Minecraft networks (LuckPerms, CoreProtect), FiveM RP backends, web apps, and Discord bots with sub-millisecond in-region latency and automated off-site snapshot backups.",
    path: "/database-hosting",
  },
  emailHosting: {
    title: "Business Email Hosting India – Custom Domain",
    description:
      "Custom domain business email hosting from ₹39/mo with Roundcube webmail, IMAP/SMTP/POP3, SpamAssassin/ClamAV filtering, and SSL/TLS encryption.",
    body: "WarNodes business email hosting starts at ₹39/month so startups, agencies, and game networks can run branded mailboxes on their own custom domain without per-seat enterprise overhead. Every tier supports responsive Roundcube webmail alongside standard IMAP, SMTP, and POP3 access for Outlook, Apple Mail, Gmail, and mobile apps, protected by SSL/TLS encryption, SpamAssassin and ClamAV filtering, plus guided SPF, DKIM, and DMARC DNS authentication for strong inbox deliverability.",
    path: "/email-hosting",
  },
  warShield: {
    title: "WarShield DDoS Proxy for Minecraft & Games",
    description:
      "Shield Minecraft and game servers in Mumbai and Singapore from L4/L7 floods with origin IP concealment, deep packet inspection, and proxies from ₹299/mo.",
    body: "WarShield is WarNodes' dedicated DDoS proxy service engineered for Minecraft networks, BungeeCord/Velocity proxies, and standalone game servers starting at ₹299/month in Mumbai and Singapore. By sitting in front of your backend infrastructure, WarShield conceals your real origin IP behind hardened edge nodes with multi-layer L3/L4/L7 scrubbing, deep packet inspection for invalid Minecraft handshakes, TCP SYN/UDP amplification filtering, and rate limiting. Teams can keep their existing dedicated or home-hosted backend IP private while routing players through low-latency Indian and Singapore POPs.",
    path: "/ddos",
  },
  contact: {
    title: "Contact Sales & 24/7 Support",
    description:
      "Reach sales and technical support via client tickets, Discord, or email for server migrations, billing help, and custom enterprise hosting quotes.",
    body: "Contact WarNodes sales and technical support through client portal tickets, official Discord community channels, or business email for free server migrations, billing assistance, custom bare-metal hardware quotes, and 24/7 operational support.",
    path: "/contact",
  },
  team: {
    title: "Leadership & Engineering Team",
    description:
      "Meet the leadership, infrastructure engineers, and community support team operating cloud, VPS, and game hosting across India and global edge nodes.",
    path: "/team",
  },
  locations: {
    title: "Global Server Locations & Network Latency",
    description:
      "Check server locations and ping across Mumbai, Delhi, Hyderabad, Singapore, Dubai, Frankfurt, and Washington DC with BGP-peered low-latency routing.",
    body: "WarNodes operates active low-latency server infrastructure across seven global locations in India (Mumbai 5–20ms, Delhi 10–25ms, Hyderabad 15–30ms), Asia-Pacific (Singapore 35–55ms), the Middle East (Dubai 40–70ms), Europe (Frankfurt 120–160ms), and North America (Washington DC 180–220ms), with Kolkata launching soon. Multi-homed BGP peering with tier-1 carriers and major Indian ISPs ensures predictable packet delivery and consistent routing for game communities, SaaS APIs, and latency-sensitive workloads worldwide.",
    path: "/locations",
  },
  infrastructure: {
    title: "Cloud Infrastructure & Bare-Metal Hardware",
    description:
      "Explore bare-metal compute specs including AMD EPYC and Intel Xeon CPUs up to 4.9 GHz, Gen4 NVMe RAID storage, KVM Type-1 isolation, and live latency.",
    body: "WarNodes builds its cloud and game hosting fabric on dedicated Intel Xeon and AMD EPYC bare-metal servers featuring up to 4.9 GHz clock speeds, enterprise ECC memory, PCIe Gen4 NVMe RAID 10 storage arrays, and KVM Type-1 hardware virtualization. Dual-homed fiber uplinks, automated OS templates, and continuous hardware telemetry across Mumbai, Delhi, Hyderabad, Singapore, Dubai, Frankfurt, and Washington DC deliver high IOPS and 99.9% uptime targets without noisy-neighbor virtualization bottlenecks.",
    path: "/infrastructure",
  },
  careers: {
    title: "Careers – Remote Infrastructure & Dev Roles",
    description:
      "Join our team remotely across Linux systems engineering, L2/L3 support, full-stack web dev, and partnerships with monthly cloud lab credits.",
    body: "Work remotely with the WarNodes engineering and support team building low-latency cloud, VPS, and game hosting infrastructure across Linux administration, L2/L3 customer operations, full-stack Next.js tooling, and partner growth.",
    path: "/careers",
  },
  dedicated: {
    title: "Frankfurt Bare-Metal Dedicated Servers",
    description:
      "Rent Intel Xeon E5 & Gold bare-metal servers in Frankfurt with 32–256 GB DDR4 RAM, 1 Gbit unmetered uplink, full IPMI/KVM root access, and DDoS protection.",
    body: "WarNodes delivers dedicated bare-metal servers in Frankfurt, Germany starting at ₹6,699/month powered by Intel Xeon E5 and Xeon Gold processors with 32 GB to 256 GB DDR4 ECC RAM, NVMe/SATA storage options, 1 Gbit unmetered bandwidth, full IPMI/KVM over IP root access, and integrated L4/L7 DDoS protection. Built for European game clusters, enterprise virtualization hosts, high-throughput proxies, and latency-sensitive compute workloads, every Frankfurt server includes isolated single-tenant hardware without noisy neighbors, instant OS reinstallation, and 24/7 remote hands support.",
    path: "/dedicated",
  },
  terms: {
    title: "Terms of Service & Acceptable Use",
    description:
      "Read the Terms of Service, Acceptable Use Policy, 99.9% SLA commitments, billing rules, and governing terms across all cloud and game hosting services.",
    path: "/terms",
  },
  policy: {
    title: "Privacy Policy (DPDP Act 2023)",
    description:
      "Learn how our cloud hosting platform collects, encrypts, and protects personal data under India's DPDP Act 2023, plus your privacy rights and controls.",
    path: "/policy",
  },
  refund: {
    title: "24-Hour Refund & Cancellation Policy",
    description:
      "Review our 24-hour money-back guarantee for eligible first-time hosting orders, original-method refund timelines, and self-service cancellation terms.",
    path: "/refund",
  },
} as const satisfies Record<string, PageSeo>

export type PageSeoKey = keyof typeof pageSeo

export const homeFaqs = [
  {
    question: "How do I get started with game server hosting?",
    answer:
      "Getting started is simple! Choose your game, select a plan, and complete your order. Your server will be deployed automatically and ready to use within minutes.",
  },
  {
    question: "What kind of support do you provide?",
    answer:
      "We offer support through tickets and Discord. Whether you need help with setup, troubleshooting, or server management, our team is ready to assist you.",
  },
  {
    question: "Can I modify server settings and configurations?",
    answer:
      "Yes! You have full control over your server. Install mods, upload files, edit configurations, manage databases, and customize your server to fit your needs.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, Credit Cards, Debit Cards, Net Banking, Digital Wallets, and selected Cryptocurrency payments for a convenient checkout experience.",
  },
  {
    question: "Do you offer DDoS protection?",
    answer:
      "Yes! Selected plans include WarShield DDoS Protection, designed to help safeguard your services against malicious attacks and unwanted traffic, ensuring better stability and uptime.",
  },
] as const

export const internalServiceLinks = [
  { href: "/vps", label: "VPS Hosting" },
  { href: "/dedicated", label: "Dedicated Servers (Frankfurt)" },
  { href: "/database-hosting", label: "Database Hosting" },
  { href: "/email-hosting", label: "Business Email Hosting" },
  { href: "/web-hosting", label: "Web Hosting" },
  { href: "/games", label: "Game Server Hosting" },
  { href: "/games/minecraft", label: "Minecraft Hosting" },
  { href: "/games/rust", label: "Rust Hosting" },
  { href: "/games/palworld", label: "Palworld Hosting" },
  { href: "/games/fivem", label: "FiveM Hosting" },
  { href: "/games/cs2", label: "Counter-Strike 2 Hosting" },
  { href: "/games/hytale", label: "Hytale Hosting" },
  { href: "/discord-bot", label: "Discord Bot Hosting" },
  { href: "/ddos", label: "WarShield DDoS Protection" },
  { href: "/locations", label: "Server Locations" },
  { href: "/infrastructure", label: "Infrastructure" },
  { href: "/contact", label: "Contact Us" },
] as const

export function buildFaqPageSchema(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteMetadata.url}/#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function buildPageMetadata(page: PageSeo): Metadata {
  const url = `${siteMetadata.url}${page.path}`

  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.title} | ${siteMetadata.name}`,
      description: page.description,
      url,
      siteName: siteMetadata.siteName,
      images: [siteMetadata.ogImage],
    },
    twitter: {
      card: "summary",
      title: `${page.title} | ${siteMetadata.name}`,
      description: page.description,
      images: [siteMetadata.logoUrl],
    },
  }
}

export const serviceListSchema = [
  { name: "VPS Hosting", url: `${siteMetadata.url}/vps` },
  { name: "Dedicated Servers (Frankfurt)", url: `${siteMetadata.url}/dedicated` },
  { name: "Database Hosting", url: `${siteMetadata.url}/database-hosting` },
  { name: "Business Email Hosting", url: `${siteMetadata.url}/email-hosting` },
  { name: "Web Hosting", url: `${siteMetadata.url}/web-hosting` },
  { name: "Game Server Hosting", url: `${siteMetadata.url}/games` },
  { name: "Minecraft Hosting", url: `${siteMetadata.url}/games/minecraft` },
  { name: "Rust Hosting", url: `${siteMetadata.url}/games/rust` },
  { name: "Palworld Hosting", url: `${siteMetadata.url}/games/palworld` },
  { name: "FiveM Hosting", url: `${siteMetadata.url}/games/fivem` },
  { name: "Counter-Strike 2 Hosting", url: `${siteMetadata.url}/games/cs2` },
  { name: "Hytale Hosting", url: `${siteMetadata.url}/games/hytale` },
  { name: "Discord Bot Hosting", url: `${siteMetadata.url}/discord-bot` },
  { name: "WarShield DDoS Protection", url: `${siteMetadata.url}/ddos` },
]

export const minecraftFaqs = [
  {
    question: "What makes WarNodes the best Minecraft server hosting in India?",
    answer:
      "WarNodes delivers ultra-low ping (5–20ms across India) through Tier-3 Mumbai and Delhi datacenters, powered by high-frequency Intel Xeon and AMD EPYC CPUs, Gen4 NVMe storage, free WarShield DDoS protection, and the lowest prices starting at just ₹35/GB (₹59/mo).",
  },
  {
    question: "How much does Minecraft server hosting cost in India?",
    answer:
      "WarNodes plans start at only ₹59/month for 2GB RAM on Intel Xeon (approx ₹35/GB for higher tiers) and ₹79/month on AMD EPYC (approx ₹39/GB). This makes WarNodes significantly more affordable than competitors like LordCloud (₹90/mo) and Shockbyte.",
  },
  {
    question: "How much RAM do I need for my Minecraft server?",
    answer:
      "For Vanilla Minecraft with 1–5 friends, 2GB RAM (COW plan) is ideal. For Paper/Purpur with 10–25 plugins, 4GB to 6GB RAM (PIG or SHEEP) is recommended. For heavy modpacks (Forge, Fabric, All the Mods, RL茫Craft), choose 8GB to 16GB RAM (SLIME or CHICKEN).",
  },
  {
    question: "Can both Java and Bedrock (mobile/console) players join my server?",
    answer:
      "Yes! Our Pterodactyl panel features pre-configured GeyserMC and Floodgate crossplay plugins. You can enable crossplay with one click so players on PC (Java), Android, iOS, Xbox, PlayStation, and Switch can all play together.",
  },
  {
    question: "Which Minecraft versions and mod loaders are supported?",
    answer:
      "We support every Minecraft release from 1.8 to 1.21+, including Paper, Purpur, Spigot, Vanilla, Forge, Fabric, NeoForge, Mohist, BungeeCord, Velocity, and Bedrock Dedicated Server.",
  },
  {
    question: "Do you offer DDoS protection for Minecraft servers?",
    answer:
      "Yes! Every Minecraft server includes free enterprise WarShield DDoS protection with L3/L4/L7 intelligent traffic scrubbing, blocking Minecraft protocol attacks, bot floods, and SYN floods without lag spikes.",
  },
  {
    question: "How do I install mods and plugins on my server?",
    answer:
      "Our customized Pterodactyl panel includes a built-in 1-click modpack installer (CurseForge, Modrinth) and plugin manager. You can also drag and drop JAR files directly through the web File Manager or high-speed SFTP.",
  },
  {
    question: "Where are your Minecraft servers located in India?",
    answer:
      "Our game nodes are located in carrier-neutral Tier-3 datacenters in Mumbai and Delhi with direct peering to Jio, Airtel, ACT, and Tata, ensuring 5–20ms latency anywhere in India.",
  },
  {
    question: "Is deployment instant after payment?",
    answer:
      "Yes, your Minecraft server is automatically provisioned and ready within 60 seconds after your payment is confirmed.",
  },
  {
    question: "Can I upload my existing Minecraft world or custom JAR file?",
    answer:
      "Absolutely. You have full root access to your server directory via SFTP and web File Manager. You can upload custom server JARs, existing world saves, datapacks, and configurations.",
  },
  {
    question: "Do you provide a free subdomain for my Minecraft server?",
    answer:
      "Yes! Every server comes with a free custom subdomain (e.g., yourname.warnode.cloud) so your players can join without typing complex port numbers.",
  },
  {
    question: "Do I get a free MySQL database for plugins?",
    answer:
      "Yes, 1 free managed MySQL database is included with every plan for plugins like LuckPerms, CoreProtect, Vault, and economy systems.",
  },
  {
    question: "Can I upgrade or downgrade my Minecraft server plan later?",
    answer:
      "Yes, you can upgrade your CPU, RAM, or storage at any time through our portal with 1 click. All your files, worlds, and settings remain completely intact.",
  },
  {
    question: "Do you offer automated backups?",
    answer:
      "Yes, automated backups with off-site replication and 1-click restoration are built directly into our panel.",
  },
  {
    question: "What payment methods are supported?",
    answer:
      "We accept all major Indian and international payment options: UPI (Google Pay, PhonePe, Paytm, BHIM), Debit/Credit Cards, NetBanking, and Crypto.",
  },
] as const

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteMetadata.url },
      ...items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 2,
        name: item.name,
        item: `${siteMetadata.url}${item.path}`,
      })),
    ],
  }
}

export function buildServicePageSchemas(opts: {
  path: string
  name: string
  serviceType: string
  description: string
  breadcrumbName: string
  areaServed: string[]
  lowPrice: number
  highPrice: number
  offerCount: number
  currency?: string
}) {
  const url = `${siteMetadata.url}${opts.path}`
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: opts.name,
        serviceType: opts.serviceType,
        url,
        description: opts.description,
        provider: { "@id": `${siteMetadata.url}/#organization` },
        areaServed: opts.areaServed.map((name) => ({ "@type": "Place", name })),
        termsOfService: `${siteMetadata.url}/terms`,
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: opts.currency ?? "INR",
          lowPrice: String(opts.lowPrice),
          highPrice: String(opts.highPrice),
          offerCount: opts.offerCount,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteMetadata.url },
          { "@type": "ListItem", position: 2, name: opts.breadcrumbName, item: url },
        ],
      },
    ],
  }
}

export function buildMinecraftProductSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Minecraft Server Hosting India",
    image: `${siteMetadata.url}/banners/minecraft-banners.webp`,
    description:
      "High-performance Minecraft server hosting in India with low latency, NVMe Gen4 SSD storage, WarShield DDoS protection, and 24/7 support. Powered by Intel Xeon and AMD EPYC processors starting from ₹35/GB (₹59/month).",
    brand: {
      "@type": "Brand",
      name: "WarNodes",
    },
    offers: {
      "@type": "AggregateOffer",
      url: `${siteMetadata.url}/minecraft-hosting`,
      priceCurrency: "INR",
      lowPrice: "59",
      highPrice: "959",
      priceValidUntil: "2026-12-31",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "WarNodes",
        url: siteMetadata.url,
      },
    },
  }
}

export function buildMinecraftFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteMetadata.url}/minecraft-hosting#faq`,
    mainEntity: minecraftFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }
}

export function buildMinecraftBreadcrumbSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteMetadata.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Minecraft Hosting",
        item: `${siteMetadata.url}/minecraft-hosting`,
      },
    ],
  }
}

export function buildMinecraftLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "WarNodes Cloud Services",
    url: siteMetadata.url,
    logo: siteMetadata.logoUrl,
    image: `${siteMetadata.url}/banners/minecraft-banners.webp`,
    telephone: "+91-8461000000",
    email: "support@warnode.cloud",
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.076,
      longitude: 72.8777,
    },
  }
}
