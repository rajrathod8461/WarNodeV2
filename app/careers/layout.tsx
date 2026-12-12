import type { ReactNode } from "react"
import { buildBreadcrumbSchema, buildPageMetadata, pageSeo } from "../lib/seo"

export const metadata = buildPageMetadata(pageSeo.careers)

export default function CareersLayout({ children }: { children: ReactNode }) {
  const schema = buildBreadcrumbSchema([{ name: "Careers", path: "/careers" }])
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
