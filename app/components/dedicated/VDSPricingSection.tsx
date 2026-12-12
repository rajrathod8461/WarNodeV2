"use client"

import { 
  Cpu, 
  MemoryStick, 
  HardDrive, 
  Wifi, 
  Check, 
  Search, 
  SlidersHorizontal, 
  RotateCcw,
  MapPin,
  CreditCard,
  ChevronRight
} from "lucide-react"
import { useState, useMemo } from "react"
import Image from "next/image"
import dediConfig from "../../config/sections/dedicated.json"
import type { DediConfig, DedicatedPlan } from "../../types/dedicated"
import { CurrencySelector, useCurrency } from "../ui/CurrencySelector"
import { useLanguage } from "../../contexts/LanguageContext"
import { CountryFlag } from "../CountryFlag"
import { useDedicatedStock } from "../../hooks/useDedicatedStock"

const config = dediConfig as DediConfig

export default function VDSPricingSection() {
  const { selectedCurrency, setSelectedCurrency, convertPrice } = useCurrency()
  const { t } = useLanguage()
  const { isOutOfStock, isChecking } = useDedicatedStock()

  // Flatten all plans for cross-filtering
  const allPlans = useMemo(() => {
    const list: (DedicatedPlan & { cpuTypeId: string; numericPrice: number; numericRam: number })[] = []
    Object.entries(config.plans).forEach(([cpuTypeId, plans]) => {
      plans.forEach((p) => {
        const numPrice = parseFloat(p.price.replace(/[£$€¥₹C\$A\$,]/g, "")) || 0
        const numRam = parseInt(p.ram.replace(/\D/g, ""), 10) || 0
        list.push({
          ...p,
          cpuTypeId,
          numericPrice: numPrice,
          numericRam: numRam,
        })
      })
    })
    return list
  }, [])

  // Filter States
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCPU, setSelectedCPU] = useState<string>("all")
  const [selectedLocation, setSelectedLocation] = useState<string>("germany")
  const [maxPrice, setMaxPrice] = useState<number>(30000)
  const [maxRam, setMaxRam] = useState<number>(256)

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery("")
    setSelectedCPU("all")
    setSelectedLocation("germany")
    setMaxPrice(30000)
    setMaxRam(256)
  }

  // Filtered plans
  const filteredPlans = useMemo(() => {
    return allPlans.filter((plan) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase()
        const matchName = plan.name.toLowerCase().includes(q)
        const matchCpu = plan.cpuDetail.toLowerCase().includes(q)
        const matchRam = plan.ram.toLowerCase().includes(q)
        const matchStorage = plan.storage.toLowerCase().includes(q)
        if (!matchName && !matchCpu && !matchRam && !matchStorage) return false
      }

      if (selectedCPU !== "all" && plan.cpuTypeId !== selectedCPU) {
        return false
      }

      if (plan.numericPrice > maxPrice) {
        return false
      }

      if (plan.numericRam > maxRam) {
        return false
      }

      return true
    })
  }, [allPlans, searchQuery, selectedCPU, maxPrice, maxRam])

  const currentLocation = config.locations.find((l) => l.id === selectedLocation) || config.locations[0]

  return (
    <div className="relative overflow-hidden bg-gray-50 px-4 pt-36 pb-16 sm:pt-40 sm:px-6 lg:px-8 dark:bg-[#0a0b0f] transition-colors duration-300 min-h-screen">
      {/* Background Banner matching sibling service pages */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-30"
          style={{ backgroundImage: `url('/dedicated.webp')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-gray-50/40 to-transparent dark:from-[#0a0b0f] dark:via-[#0a0b0f]/30 dark:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 via-gray-50/80 to-gray-50/40 dark:from-[#0a0b0f] dark:via-[#0a0b0f]/55 dark:to-[#0a0b0f]/60" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header Section matching WarNodes theme */}
        <div className="mb-8 text-left">
          <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              {/* Category Badge & Dedicated Frankfurt Location Pill */}
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <div className="card-primary inline-flex items-center gap-2 rounded-tl-2xl rounded-br-2xl border border-secondary px-4 py-2">
                  <span className="icon-text-primary text-xs sm:text-sm font-medium orbitron-font">
                    Dedicated Servers
                  </span>
                </div>
                <div className="inline-flex items-center gap-2 rounded-tl-2xl rounded-br-2xl border border-secondary bg-white/80 dark:bg-gray-950/30 px-3.5 py-2 text-xs font-semibold text-gray-800 dark:text-gray-200 backdrop-blur-sm shadow-sm">
                  <CountryFlag code="de" alt="Germany flag" size="sm" />
                  <span>Frankfurt, Germany</span>
                  <span aria-hidden="true" className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-0.5" />
                </div>
              </div>

              {/* Title with Doodle Underline */}
              <h1 className="orbitron-font mb-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white tracking-tight flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Dedicated Server</span>{" "}
                <span className="icon-text-primary relative inline-block">
                  Solutions
                  <svg
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 1418 125"
                    className="absolute left-0 w-full text-icon-text-primary top-full -mt-1 pointer-events-none"
                    fill="currentColor"
                  >
                    <path d="M1412.29 72.17c-11.04-5.78-20.07-14.33-85.46-25.24-22.37-3.63-44.69-7.56-67.07-11.04-167.11-22.06-181.65-21.24-304.94-30.56C888.78 1.39 822.57 1.1 756.44 0c-46.63-.11-93.27 1.56-139.89 2.5C365.5 13.55 452.86 7.68 277.94 23.15 202.57 33.32 127.38 45.01 52.07 55.69c-11.23 2.41-22.63 4.17-33.71 7.22C6.1 66.33 5.64 66.19 3.89 67.79c-7.99 5.78-2.98 20.14 8.72 17.5 33.99-9.47 32.28-8.57 178.06-29.66 4.26 4.48 7.29 3.38 18.42 3.11 13.19-.32 26.38-.53 39.56-1.12 53.51-3.81 106.88-9.62 160.36-13.95 18.41-1.3 36.8-3.12 55.21-4.7 23.21-1.16 46.43-2.29 69.65-3.4 120.28-2.16 85.46-3.13 234.65-1.52 23.42.99 1.57-.18 125.72 6.9 96.61 8.88 200.92 27.94 295.42 46.12 40.87 7.91 116.67 23.2 156.31 36.78 3.81 1.05 8.28-.27 10.51-3.58 3.17-3.72 2.66-9.7-.78-13.13-3.25-3.12-8.14-3.44-12.18-5.08-17.89-5.85-44.19-12.09-63.67-16.56l26.16 3.28c23.02 3.13 46.28 3.92 69.34 6.75 10.8.96 25.43 1.81 34.34-4.39 2.26-1.54 4.86-2.75 6.21-5.27 2.76-4.59 1.13-11.06-3.59-13.68ZM925.4 23.77c37.64 1.4 153.99 10.85 196.64 14.94 45.95 5.51 91.89 11.03 137.76 17.19 24.25 4.77 74.13 11.21 101.72 18.14-11.87-1.15-23.77-1.97-35.65-3.06-133.46-15.9-266.8-33.02-400.47-47.21Z" />
                  </svg>
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 max-w-3xl leading-relaxed">
                Enterprise bare-metal dedicated servers hosted exclusively in Frankfurt, Germany. Equipped with high-frequency Intel Xeon hardware, 1 Gbit unmetered uplinks, full root IPMI/KVM access, and 99.9% uptime.
              </p>
            </div>

            {/* Currency Selector */}
            <CurrencySelector
              selectedCurrency={selectedCurrency}
              onCurrencyChange={setSelectedCurrency}
              className="mt-2 w-full sm:mt-0 sm:w-52 shrink-0"
            />
          </div>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Left Sidebar: Filters */}
          <div className="lg:col-span-3 rounded-tl-2xl rounded-br-2xl border border-secondary bg-white/85 dark:bg-gray-950/30 backdrop-blur-xl p-5 shadow-sm space-y-5">
            {/* Header: Filters + Reset */}
            <div className="flex items-center justify-between border-b border-secondary/60 pb-3">
              <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold text-sm orbitron-font">
                <SlidersHorizontal className="w-4 h-4 icon-primary" aria-hidden="true" />
                <span>Filters</span>
              </div>
              <button
                type="button"
                onClick={handleResetFilters}
                className="flex items-center gap-1 text-xs font-medium text-gray-500 dark:text-gray-400 hover:text-icon-text-primary transition-colors duration-150"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>

            {/* SEARCH Filter */}
            <search className="space-y-2 block">
              <label
                htmlFor="dedicated-plan-search"
                className="inline-flex items-center gap-1.5 card-primary border border-secondary px-2.5 py-0.5 rounded-md text-[10px] font-bold icon-text-primary uppercase tracking-wider"
              >
                <Search className="w-3 h-3 icon-primary" aria-hidden="true" />
                <span>Search</span>
              </label>
              <div className="relative">
                <Search aria-hidden="true" className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="dedicated-plan-search"
                  type="search"
                  autoCorrect="off"
                  spellCheck={false}
                  placeholder="Search plans..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-100/80 dark:bg-white/[0.04] border border-secondary rounded-xl pl-8 pr-3 py-2 text-base sm:text-xs text-gray-900 dark:text-white placeholder-gray-500 focus:border-blue-500 transition-colors"
                />
              </div>
            </search>

            {/* PRICE RANGE Filter */}
            <div className="space-y-2">
              <label
                htmlFor="dedicated-max-price"
                className="inline-flex items-center gap-1.5 card-primary border border-secondary px-2.5 py-0.5 rounded-md text-[10px] font-bold icon-text-primary uppercase tracking-wider"
              >
                <CreditCard className="w-3 h-3 icon-primary" aria-hidden="true" />
                <span>Price Range</span>
              </label>
              <div className="flex items-center justify-between text-xs font-bold text-gray-800 dark:text-gray-200 tabular-nums">
                <span className="bg-gray-100/80 dark:bg-white/[0.04] border border-secondary px-3 py-1.5 rounded-lg text-xs">
                  {convertPrice("₹6,699.00")}
                </span>
                <span className="bg-gray-100/80 dark:bg-white/[0.04] border border-secondary px-3 py-1.5 rounded-lg text-xs">
                  {convertPrice(`₹${maxPrice.toLocaleString()}.00`)}
                </span>
              </div>
              <input
                id="dedicated-max-price"
                type="range"
                min="6699"
                max="30000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[var(--button-primary)]"
              />
            </div>

            {/* MEMORY (RAM) Filter */}
            <div className="space-y-2">
              <label
                htmlFor="dedicated-max-ram"
                className="inline-flex items-center gap-1.5 card-primary border border-secondary px-2.5 py-0.5 rounded-md text-[10px] font-bold icon-text-primary uppercase tracking-wider"
              >
                <MemoryStick className="w-3 h-3 icon-primary" aria-hidden="true" />
                <span>Memory (RAM)</span>
              </label>
              <div className="flex items-center justify-between text-xs font-bold text-gray-800 dark:text-gray-200 tabular-nums">
                <span className="bg-gray-100/80 dark:bg-white/[0.04] border border-secondary px-3 py-1.5 rounded-lg text-xs">
                  16 GB
                </span>
                <span className="bg-gray-100/80 dark:bg-white/[0.04] border border-secondary px-3 py-1.5 rounded-lg text-xs">
                  {maxRam} GB
                </span>
              </div>
              <input
                id="dedicated-max-ram"
                type="range"
                min="16"
                max="256"
                step="16"
                value={maxRam}
                onChange={(e) => setMaxRam(Number(e.target.value))}
                className="w-full h-1.5 bg-gray-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[var(--button-primary)]"
              />
            </div>

            {/* CPU TYPE Filter */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 card-primary border border-secondary px-2.5 py-0.5 rounded-md text-[10px] font-bold icon-text-primary uppercase tracking-wider">
                <Cpu className="w-3 h-3 icon-primary" aria-hidden="true" />
                <span>CPU Type</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <button
                  type="button"
                  aria-pressed={selectedCPU === "all"}
                  onClick={() => setSelectedCPU("all")}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 border ${
                    selectedCPU === "all"
                      ? "button-primary border-primary text-button-primary shadow-sm"
                      : "bg-gray-100/70 dark:bg-white/[0.03] border-secondary text-gray-700 dark:text-gray-300 hover:border-blue-500/50 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  <span className="font-semibold">All CPUs</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full ${selectedCPU === "all" ? "bg-white/20 text-white" : "bg-gray-200 dark:bg-white/10 text-gray-700 dark:text-gray-300"}`}>
                    {allPlans.length}
                  </span>
                </button>

                {config.planTypes.map((cpu) => {
                  const isSelected = selectedCPU === cpu.id
                  const count = allPlans.filter((p) => p.cpuTypeId === cpu.id).length

                  return (
                    <button
                      key={cpu.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedCPU(cpu.id)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 border ${
                        isSelected
                          ? "button-primary border-primary text-button-primary shadow-sm"
                          : "bg-gray-100/70 dark:bg-white/[0.03] border-secondary text-gray-700 dark:text-gray-300 hover:border-blue-500/50 hover:text-gray-900 dark:hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Image
                          src={cpu.image || "/cpu/intel.png"}
                          alt={cpu.name}
                          width={18}
                          height={18}
                          className="object-contain shrink-0"
                        />
                        <span className="truncate">{cpu.displayName}</span>
                      </div>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${isSelected ? "bg-white/20 text-white" : "bg-gray-200 dark:bg-white/10 text-gray-700 dark:text-gray-300"}`}>
                        {count}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* LOCATION Filter */}
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 card-primary border border-secondary px-2.5 py-0.5 rounded-md text-[10px] font-bold icon-text-primary uppercase tracking-wider">
                <MapPin className="w-3 h-3 icon-primary" aria-hidden="true" />
                <span>Location</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {config.locations.map((location) => {
                  const isSelected = selectedLocation === location.id

                  return (
                    <button
                      key={location.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedLocation(location.id)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-150 border ${
                        isSelected
                          ? "button-primary border-primary text-button-primary shadow-sm"
                          : "bg-gray-100/70 dark:bg-white/[0.03] border-secondary text-gray-700 dark:text-gray-300 hover:border-blue-500/50"
                      }`}
                    >
                      <CountryFlag
                        code={location.flag}
                        alt={`${location.name} flag`}
                        size="sm"
                      />
                      <span>{location.displayName}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Section: Plans Grid */}
          <div className="lg:col-span-9 space-y-4">
            {/* Showing X plans counter */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                Showing <span className="icon-text-primary font-bold tabular-nums">{filteredPlans.length}</span> dedicated plans
              </p>
            </div>

            {/* Plans Grid matching WarNodes system */}
            {filteredPlans.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredPlans.map((plan) => {
                  const outOfStock = isOutOfStock(plan.id)

                  return (
                    <div
                      key={plan.id}
                      className={`group relative overflow-hidden rounded-tl-2xl rounded-br-2xl border backdrop-blur-xl transition-all duration-300 hover:hover-gradient dark:hover:hover-gradient hover:-translate-y-1 shadow-sm hover:shadow-xl hover:shadow-black/20 flex flex-col justify-between ${
                        plan.badge && !outOfStock
                          ? "border-primary shadow-lg shadow-primary/10 bg-white dark:bg-gray-950/40 ring-1 ring-primary/40 hover:border-primary"
                          : "border-secondary bg-white dark:bg-gray-950/20 hover:border-secondary"
                      }`}
                    >
                      <div className="p-6">
                        {/* Top Status / Plan Badge Row */}
                        <div className="mb-4 flex min-h-[26px] items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            Bare Metal
                          </span>
                          {outOfStock ? (
                            <span className="rounded-tl-xl rounded-br-xl bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-sm shrink-0">
                              Out of stock
                            </span>
                          ) : plan.badge ? (
                            <span className="button-primary rounded-tl-xl rounded-br-xl px-3 py-1 text-xs font-semibold text-white shadow-sm shrink-0">
                              {plan.badge}
                            </span>
                          ) : null}
                        </div>

                        {/* Top Row: CPU Icon + Plan Name + Subtitle */}
                        <div className="flex items-center gap-3.5 mb-5">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl card-primary border border-secondary">
                            <Cpu className="h-6 w-6 icon-primary" aria-hidden="true" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="orbitron-font text-lg font-bold text-gray-900 dark:text-white tracking-wide leading-snug">
                              {plan.name}
                            </h3>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 font-medium leading-snug">
                              {plan.cpuDetail}
                            </p>
                          </div>
                        </div>

                        {/* Price Tag */}
                        <div className="flex items-baseline mb-6">
                          <span className="orbitron-font text-3xl font-bold text-gray-900 dark:text-white tracking-tight leading-none tabular-nums">
                            {convertPrice(plan.price)}
                          </span>
                          <span className="ml-1.5 text-sm text-gray-500 dark:text-gray-400 font-medium">
                            {plan.period}
                          </span>
                        </div>

                        {/* 2x2 Specs Grid matching Database / VPS */}
                        <div className="grid grid-cols-2 gap-y-4 gap-x-3 mb-5 pt-4 border-t border-secondary/60">
                          {/* CPU Cores */}
                          <div className="flex items-start gap-2">
                            <Cpu className="w-4 h-4 icon-primary mt-0.5 shrink-0" aria-hidden="true" />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                                {plan.cpu}
                              </p>
                              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                                {plan.cpuDetail}
                              </p>
                            </div>
                          </div>

                          {/* RAM */}
                          <div className="flex items-start gap-2">
                            <MemoryStick className="w-4 h-4 icon-primary mt-0.5 shrink-0" aria-hidden="true" />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                                {plan.ram}
                              </p>
                              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                                {plan.ramDetail}
                              </p>
                            </div>
                          </div>

                          {/* Storage */}
                          <div className="flex items-start gap-2">
                            <HardDrive className="w-4 h-4 icon-primary mt-0.5 shrink-0" aria-hidden="true" />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                                {plan.storage}
                              </p>
                              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                                {plan.storageDetail}
                              </p>
                            </div>
                          </div>

                          {/* Bandwidth */}
                          <div className="flex items-start gap-2">
                            <Wifi className="w-4 h-4 icon-primary mt-0.5 shrink-0" aria-hidden="true" />
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-gray-900 dark:text-white leading-tight">
                                {plan.bandwidth}
                              </p>
                              <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                                {plan.bandwidthDetail}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Features Checkmarks */}
                        <div className="space-y-2 mb-5 pt-4 border-t border-secondary/60">
                          {plan.features.map((feature, i) => (
                            <div key={i} className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-300">
                              <Check className="w-3.5 h-3.5 icon-primary shrink-0 stroke-[2.5]" aria-hidden="true" />
                              <span className="truncate">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Card Footer: Location pill + Order Button */}
                      <div className="px-6 pb-6 pt-0 space-y-4">
                        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                          <span>Available in</span>
                          <div className="inline-flex items-center gap-1.5 card-primary border border-secondary px-2.5 py-1 rounded-full">
                            <CountryFlag
                              code={currentLocation.flag}
                              alt={currentLocation.name}
                              size="sm"
                            />
                            <span className="text-xs font-semibold text-gray-900 dark:text-white">
                              {currentLocation.displayName}
                            </span>
                          </div>
                        </div>

                        {isChecking ? (
                          <button
                            type="button"
                            disabled
                            className="w-full bg-gray-200 dark:bg-white/5 border border-secondary text-gray-500 dark:text-gray-400 font-semibold py-3 px-4 rounded-lg cursor-wait flex items-center justify-center gap-2 text-sm"
                          >
                            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                            <span>Checking stock…</span>
                          </button>
                        ) : outOfStock ? (
                          <button
                            type="button"
                            disabled
                            className="w-full cursor-not-allowed rounded-lg border border-red-500/40 bg-red-500/10 py-3 px-4 text-sm font-semibold text-red-500 dark:text-red-400 flex items-center justify-center gap-2"
                          >
                            <span>Out of stock</span>
                          </button>
                        ) : (
                          <a
                            href={plan.orderLink}
                            className="w-full button-primary border border-transparent text-button-primary font-semibold py-3 px-4 rounded-lg shadow-sm hover:shadow-md hover:hover-gradient hover:text-icon-text-primary hover:border-secondary flex items-center justify-center gap-2 transition-all duration-300 text-sm"
                          >
                            <span>{t("common.orderNow")}</span>
                            <ChevronRight className="w-4 h-4" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 px-4 rounded-tl-2xl rounded-br-2xl border border-secondary bg-white/85 dark:bg-gray-950/30 backdrop-blur-xl text-center">
                <div className="w-16 h-16 rounded-tl-2xl rounded-br-2xl card-primary border border-secondary flex items-center justify-center mb-4 icon-primary">
                  <Cpu className="w-8 h-8" aria-hidden="true" />
                </div>
                <h3 className="orbitron-font text-xl font-bold text-gray-900 dark:text-white mb-2">
                  No matching servers found
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 max-w-sm mb-6">
                  Try adjusting your search criteria or price/RAM sliders to see more available configurations.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 button-primary text-button-primary border border-transparent hover:border-secondary hover:hover-gradient hover:text-icon-text-primary text-xs font-bold rounded-lg transition-all duration-200"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
