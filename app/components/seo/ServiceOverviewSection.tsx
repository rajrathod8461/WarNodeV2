import Link from "next/link"
import { ChevronRight, Server } from "lucide-react"
import { internalServiceLinks, pageSeo, type PageSeoKey } from "../../lib/seo"

type Props = {
  pageKey: PageSeoKey
}

export default function ServiceOverviewSection({ pageKey }: Props) {
  const page = pageSeo[pageKey]
  const body = "body" in page && page.body ? page.body : page.description
  const titleWords = page.title.trim().split(" ")
  const lastWord = titleWords.slice(-1)[0] ?? page.title
  const leadingTitle = titleWords.slice(0, -1).join(" ")

  // Split long overview paragraphs into two scannable paragraphs at a sentence boundary
  const sentences = body.match(/[^.!?]+[.!?]+/g) ?? [body]
  const splitIdx = Math.ceil(sentences.length / 2)
  const firstParagraph = sentences.slice(0, splitIdx).join(" ").trim()
  const secondParagraph = sentences.slice(splitIdx).join(" ").trim()

  return (
    <section
      aria-labelledby={`overview-${pageKey}`}
      className="relative bg-gray-50 dark:bg-[#0a0b0f] py-10 sm:py-14 px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px bottom-border-gradient opacity-50"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="rounded-tl-2xl rounded-br-2xl border border-gray-200/80 dark:border-white/[0.08] bg-white/70 dark:bg-[#0e1017]/80 backdrop-blur-sm p-6 sm:p-8 lg:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-tl-xl rounded-br-xl border border-secondary card-primary px-3.5 py-1.5 mb-4">
                <Server className="w-3.5 h-3.5 icon-primary shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium icon-text-primary">Platform Overview</span>
              </div>

              <h2
                id={`overview-${pageKey}`}
                className="orbitron-font text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-4 leading-snug"
              >
                {leadingTitle ? `${leadingTitle} ` : ""}
                <span className="icon-text-primary">{lastWord}</span>
              </h2>

              <div className="space-y-3 text-sm sm:text-[15px] text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl">
                <p>{firstParagraph}</p>
                {secondParagraph ? <p>{secondParagraph}</p> : null}
              </div>
            </div>

            <nav
              aria-label="Explore WarNodes hosting services"
              className="lg:col-span-5 rounded-tl-2xl rounded-br-2xl border border-gray-200/70 dark:border-white/[0.07] bg-gray-50/80 dark:bg-white/[0.02] p-5"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-900 dark:text-gray-200 mb-3">
                Explore Services
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs sm:text-[13px]">
                {internalServiceLinks.map((link) => {
                  const isCurrent = page.path === link.href
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`group flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 transition-colors no-underline ${
                          isCurrent
                            ? "border border-secondary bg-blue-500/10 text-icon-text-primary font-semibold"
                            : "text-gray-700 dark:text-gray-300 hover:bg-gray-200/60 dark:hover:bg-white/[0.05] hover:text-gray-900 dark:hover:text-white"
                        }`}
                      >
                        <span className="truncate">{link.label}</span>
                        <ChevronRight
                          className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                            isCurrent
                              ? "text-icon-text-primary"
                              : "text-gray-400 dark:text-gray-500 group-hover:translate-x-0.5 group-hover:text-icon-text-primary"
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  )
}
