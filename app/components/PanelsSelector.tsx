"use client"

import { useEffect, useId, useRef, useState } from "react"
import { ChevronDown, LayoutGrid } from "lucide-react"
import navigationConfig from "../config/sections/navigation.json"
import type { NavigationConfig } from "../types/navigation"
import { useLanguage } from "../contexts/LanguageContext"

const config = navigationConfig as NavigationConfig

interface PanelsSelectorProps {
  className?: string
  variant?: "compact" | "full"
}

export default function PanelsSelector({
  className = "",
  variant = "compact",
}: PanelsSelectorProps) {
  const { t } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const panelMenuId = useId()

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false)
    }
    const handlePointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    document.addEventListener("mousedown", handlePointerDown)
    return () => {
      document.removeEventListener("keydown", handleKeyDown)
      document.removeEventListener("mousedown", handlePointerDown)
    }
  }, [isOpen])

  if (!config.panels?.length) return null

  const panelItemClass =
    "block rounded-lg border border-primary p-3 transition-colors hover:border-secondary hover:hover-gradient"

  if (variant === "full") {
    return (
      <div className={`space-y-2 ${className}`}>
        {config.panels.map((panel) => (
          <a
            key={panel.href}
            href={panel.href}
            target="_blank"
            rel="noopener noreferrer"
            className={panelItemClass}
          >
            <span className="mb-1 block text-sm font-semibold text-gray-900 dark:text-white">{panel.name}</span>
            <span className="block text-xs text-gray-600 dark:text-gray-300">{panel.host}</span>
          </a>
        ))}
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`relative group/panels ${className}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="relative flex items-center space-x-2 px-4 py-6 text-sm font-medium text-gray-700 transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-center after:scale-x-0 after:bg-button-bg after:transition-transform after:duration-300 after:content-[''] hover:text-icon-text-primary group-hover/panels:text-icon-text-primary group-hover/panels:after:scale-x-100 hover:hover-gradient group-hover/panels:hover-gradient dark:text-slate-200 dark:hover:text-icon-text-primary dark:group-hover/panels:text-icon-text-primary"
        aria-expanded={isOpen}
        aria-controls={panelMenuId}
      >
        <LayoutGrid className="h-4 w-4" aria-hidden="true" />
        <span>{t("navbar.panels")}</span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${isOpen ? "rotate-180" : "group-hover/panels:rotate-180"}`}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelMenuId}
        hidden={!isOpen}
        className={`absolute top-full left-0 z-[70] -mt-[2px] w-[280px] rounded-b-xl border-t-2 border-top-nav bg-white p-4 shadow-lg transition-opacity duration-200 dark:bg-black/90 ${
          isOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="space-y-2">
          {config.panels.map((panel) => (
            <li key={panel.href}>
              <a
                href={panel.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className={panelItemClass}
              >
                <span className="mb-1 block text-sm font-semibold text-gray-900 dark:text-white">{panel.name}</span>
                <span className="block text-xs text-gray-600 dark:text-gray-300">{panel.host}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
