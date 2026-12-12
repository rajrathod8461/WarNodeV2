import type { MetadataRoute } from "next"
import { siteMetadata } from "./lib/site-metadata"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
      {
        userAgent: [
          "OAI-SearchBot",
          "ChatGPT-User",
          "Claude-SearchBot",
          "Claude-User",
          "PerplexityBot",
          "Perplexity-User",
          "Google-Agent",
          "GPTBot",
          "ClaudeBot",
          "anthropic-ai",
          "Google-Extended",
          "Applebot-Extended",
        ],
        allow: "/",
      },
      {
        userAgent: ["CCBot", "cohere-ai"],
        disallow: "/",
      },
    ],
    sitemap: `${siteMetadata.url}/sitemap.xml`,
  }
}
