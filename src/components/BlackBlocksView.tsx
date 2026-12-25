import { ArrowRight, Minus, Plus, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  BLACK_BLOCK_PRESETS,
  DOMAINS,
  calculateBlockPricing,
  rebalanceAllocationToSize,
  type DomainId,
} from '../data/hawenData'

const DOMAIN_COLORS: Record<DomainId, string> = {
  engineering: '#111111',
  legal: '#7EC8FF',
  security: '#FF8A4C',
  'ai-safety': '#C4F041',
  compliance: '#2F2F2C',
  design: '#B9E2FF',
  finance: '#FFB58B',
  operations: '#DDF68E',
}

export function BlackBlocksView() {
  const [allocation, setAllocation] = useState<Record<DomainId, number>>({
    ...BLACK_BLOCK_PRESETS[1].allocation,
  })
  const [activePresetId, setActivePresetId] = useState<string>(BLACK_BLOCK_PRESETS[1].id)
  const [annual, setAnnual] = useState(false)
  const [personalRevetting, setPersonalRevetting] = useState(false)
  const [deployOpen, setDeployOpen] = useState(false)
  const [deployedRef, setDeployedRef] = useState<string | null>(null)
  const [founderEmail, setFounderEmail] = useState('')
  const [projectName, setProjectName] = useState('')

  const pricing = useMemo(
    () => calculateBlockPricing(allocation, annual, personalRevetting),
    [allocation, annual, personalRevetting],
  )

  const visualUnits = useMemo(() => {
    const units: { domainId: DomainId; color: string; label: string }[] = []
    DOMAINS.forEach((domain) => {
      const count = allocation[domain.id] || 0
      for (let i = 0; i < count; i++) {
        units.push({
          domainId: domain.id,
          color: DOMAIN_COLORS[domain.id],
          label: `${domain.shortLabel} #${i + 1}`,
        })
      }
    })
    return units
  }, [allocation])

  const handlePreset = (presetId: string) => {
    const preset = BLACK_BLOCK_PRESETS.find((p) => p.id === presetId)
    if (!preset) return
    setActivePresetId(preset.id)
    setAllocation({ ...preset.allocation })
  }

  const handleSizeSlider = (newSize: number) => {
    setActivePresetId('custom')
    setAllocation((prev) => rebalanceAllocationToSize(prev, newSize))
  }

  const adjustDomain = (domainId: DomainId, delta: number) => {
    setActivePresetId('custom')
    setAllocation((prev) => {
      const nextVal = Math.max(0, (prev[domainId] || 0) + delta)
      const next = { ...prev, [domainId]: nextVal }
      const total = Object.values(next).reduce((a, b) => a + b, 0)
      if (total < 10 || total > 200) return prev
      return next
    })
  }

  const handleConfirmDeploy = (e: React.FormEvent) => {
    e.preventDefault()
    setDeployedRef(`BLK-${Math.floor(1000 + Math.random() * 9000)}`)
  }

  const gridColsClass =
    pricing.totalSeats <= 16
      ? 'grid-cols-5 sm:grid-cols-8'
      : pricing.totalSeats <= 36
        ? 'grid-cols-6 sm:grid-cols-10'
        : pricing.totalSeats <= 80
          ? 'grid-cols-10 sm:grid-cols-14'
          : 'grid-cols-10 sm:grid-cols-16 md:grid-cols-20'

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      {/* Header */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end sm:gap-6">
        <div>
          <span className="font-hand text-[22px] font-semibold text-[#5C5C58] sm:text-[26px]">
            For solo devs &amp; small founders
          </span>
          <h1 className="text-[34px] leading-[1.08] font-extrabold tracking-[-0.035em] text-[#111111] sm:text-[54px] sm:leading-[1.05]">
            Blocks{' '}
            <span className="inline-block -rotate-1 rounded-xl bg-[#C4F041] px-2.5 py-0.5 text-[24px] sm:rounded-2xl sm:px-3 sm:text-[42px]">
              10–200
            </span>
          </h1>
        </div>

        <div className="inline-flex self-start rounded-full bg-white p-1 shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:self-auto">
          <button
            onClick={() => setAnnual(false)}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
              !annual ? 'bg-[#111111] text-white' : 'text-[#5C5C58]'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`rounded-full px-4 py-2 text-[13px] font-semibold transition ${
              annual ? 'bg-[#C4F041] text-[#111111]' : 'text-[#5C5C58]'
            }`}
          >
            Annual -15%
          </button>
        </div>
      </div>

      {/* Presets — smooth horizontal strip on mobile */}
      <div className="no-scrollbar -mx-4 mt-7 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:mt-8 sm:flex-wrap sm:gap-2.5 sm:px-0">
        {BLACK_BLOCK_PRESETS.map((preset) => {
          const active = activePresetId === preset.id
          return (
            <button
              key={preset.id}
              onClick={() => handlePreset(preset.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                active
                  ? 'bg-[#111111] text-white'
                  : 'bg-white text-[#5C5C58] hover:text-[#111111]'
              }`}
            >
              {preset.name} · {preset.size}
            </button>
          )
        })}
      </div>

      {/* Main Grid */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-8">
          {/* Slider + Live Matrix Card */}
          <div className="rounded-[32px] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <div>
                <span className="text-[44px] font-extrabold tracking-tight text-[#111111]">
                  {pricing.totalSeats}
                </span>
                <span className="ml-2 text-[16px] font-medium text-[#5C5C58]">
                  specialists on standby
                </span>
              </div>
              <span className="rounded-full bg-[#C4F041] px-3 py-1 font-mono text-[11px] font-semibold text-[#111111]">
                {pricing.volumeDiscountPct}% volume discount
              </span>
            </div>

            <div className="mt-6">
              <input
                type="range"
                min={10}
                max={200}
                step={1}
                value={pricing.totalSeats}
                onChange={(e) => handleSizeSlider(Number(e.target.value))}
                className="hawen-slider w-full"
                aria-label="Block size from 10 to 200"
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-[#7A7A73]">
                <span>10</span>
                <span>50</span>
                <span>100</span>
                <span>150</span>
                <span>200</span>
              </div>
            </div>

            <div className="mt-6 rounded-[24px] bg-[#F0F0EE] p-4">
              <div className={`grid gap-1.5 ${gridColsClass}`}>
                {visualUnits.map((unit, idx) => (
                  <div
                    key={`${unit.domainId}-${idx}`}
                    title={unit.label}
                    style={{
                      backgroundColor: unit.color,
                      animationDelay: `${Math.min(idx * 8, 360)}ms`,
                    }}
                    className="block-pop aspect-square rounded-[5px] transition-transform duration-200 hover:z-10 hover:scale-135 hover:rotate-6"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Domain Allocation Card */}
          <div className="rounded-[32px] bg-white p-6 sm:p-8">
            <h2 className="text-[20px] font-bold tracking-tight text-[#111111]">
              Customize domain mix
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {DOMAINS.map((domain) => {
                const count = allocation[domain.id] || 0
                return (
                  <div
                    key={domain.id}
                    className="flex items-center justify-between rounded-2xl bg-[#F0F0EE] px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className="h-3.5 w-3.5 rounded-[4px]"
                        style={{ backgroundColor: DOMAIN_COLORS[domain.id] }}
                      />
                      <div>
                        <div className="text-[13px] font-bold text-[#111111]">
                          {domain.shortLabel}
                        </div>
                        <div className="font-mono text-[10px] text-[#5C5C58]">
                          ${domain.blockMonthlyUnitUsd}/mo base
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustDomain(domain.id, -1)}
                        disabled={count <= 0 || pricing.totalSeats <= 10}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111111] transition hover:bg-[#111111] hover:text-white disabled:opacity-30"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center font-mono text-[13px] font-semibold">
                        {count}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustDomain(domain.id, 1)}
                        disabled={pricing.totalSeats >= 200}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111111] transition hover:bg-[#111111] hover:text-white disabled:opacity-30"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Sticky Dark Receipt */}
        <div className="lg:col-span-4">
          <div className="sticky top-24 rounded-[32px] bg-[#111111] p-7 text-white shadow-[0_24px_60px_rgba(0,0,0,0.16)]">
            <div className="font-hand text-[24px] text-[#C4F041]">Monthly subscription</div>
            <div className="mt-1 text-[44px] font-extrabold tracking-tight">
              ${pricing.totalMonthly.toLocaleString()}
              <span className="ml-1 text-[15px] font-medium text-white/50">/mo</span>
            </div>
            <div className="font-mono text-[11px] text-white/60">
              ${pricing.effectivePerSeat} blended per specialist
            </div>

            <div className="mt-6 space-y-2.5 border-y border-white/10 py-5 text-[13px]">
              <div className="flex justify-between text-white/70">
                <span>Base ({pricing.totalSeats} units)</span>
                <span className="font-mono">${pricing.rawMonthly.toLocaleString()}</span>
              </div>
              {pricing.volumeDiscountPct > 0 && (
                <div className="flex justify-between text-[#C4F041]">
                  <span>Volume discount</span>
                  <span className="font-mono">-{pricing.volumeDiscountPct}%</span>
                </div>
              )}
              {annual && (
                <div className="flex justify-between text-[#C4F041]">
                  <span>Annual term</span>
                  <span className="font-mono">-15%</span>
                </div>
              )}
              {personalRevetting && (
                <div className="flex justify-between text-[#FF8A4C]">
                  <span>Personal 1:1 re-vetting</span>
                  <span className="font-mono">
                    +${pricing.revettingMonthlyAdd.toLocaleString()}
                  </span>
                </div>
              )}
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-2xl bg-white/[0.07] p-4">
              <input
                type="checkbox"
                checked={personalRevetting}
                onChange={(e) => setPersonalRevetting(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#C4F041]"
              />
              <div className="text-[12px] leading-snug">
                <div className="font-semibold text-white">Add personal re-vetting</div>
                <p className="mt-0.5 text-white/60">
                  Dedicated 1:1 interviews for every seat (+$45/unit/mo).
                </p>
              </div>
            </label>

            <button
              onClick={() => {
                setDeployedRef(null)
                setDeployOpen(true)
              }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C4F041] py-3.5 text-[14px] font-bold text-[#111111] transition hover:brightness-95"
            >
              Reserve {pricing.totalSeats}-person Block
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {deployOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl sm:rounded-[32px] sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <div className="font-mono text-[11px] text-[#5C5C58] uppercase">
                  {deployedRef ? 'Reserved' : 'Deploy Block'}
                </div>
                <h3 className="mt-1 text-[28px] font-extrabold tracking-tight text-[#111111]">
                  {deployedRef ? deployedRef : `${pricing.totalSeats} specialists`}
                </h3>
              </div>
              <button
                onClick={() => setDeployOpen(false)}
                className="rounded-full bg-[#F0F0EE] p-2 text-[#111111]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {deployedRef ? (
              <div className="mt-5 space-y-5">
                <p className="text-[14px] leading-relaxed text-[#5C5C58]">
                  Your <strong>{pricing.totalSeats}-person Block</strong> ($
                  {pricing.totalMonthly.toLocaleString()}/mo) is queued for{' '}
                  <strong>{projectName || 'your product'}</strong>. Sent confirmation to{' '}
                  <strong>{founderEmail}</strong>.
                </p>
                <button
                  onClick={() => setDeployOpen(false)}
                  className="w-full rounded-full bg-[#111111] py-3 text-[14px] font-semibold text-white"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmDeploy} className="mt-5 space-y-4">
                <input
                  required
                  type="email"
                  value={founderEmail}
                  onChange={(e) => setFounderEmail(e.target.value)}
                  placeholder="Work email"
                  className="w-full rounded-2xl bg-[#F0F0EE] px-4 py-3 text-[14px] text-[#111111] outline-none focus:ring-2 focus:ring-[#111111]"
                />
                <input
                  required
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="Product name"
                  className="w-full rounded-2xl bg-[#F0F0EE] px-4 py-3 text-[14px] text-[#111111] outline-none focus:ring-2 focus:ring-[#111111]"
                />
                <button
                  type="submit"
                  className="w-full rounded-full bg-[#111111] py-3.5 text-[14px] font-semibold text-white"
                >
                  Confirm (${pricing.totalMonthly.toLocaleString()}/mo)
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
