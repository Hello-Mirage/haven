import { ArrowRight, Minus, Plus, ShieldCheck, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  DOMAINS,
  DOMAIN_MAP,
  ENTERPRISE_PRESETS,
  type DomainId,
  type Specialist,
} from '../data/hawenData'

interface EnterpriseViewProps {
  specialists: Specialist[]
  selectedOrderIds: string[]
  onRemoveOrderSpecialist: (id: string) => void
  onGoToBench: () => void
}

const REVETTING_FEE_PER_CANDIDATE = 250

export function EnterpriseView({
  specialists,
  selectedOrderIds,
  onRemoveOrderSpecialist,
  onGoToBench,
}: EnterpriseViewProps) {
  const [counts, setCounts] = useState<Record<DomainId, number>>({
    engineering: 10,
    legal: 10,
    security: 10,
    'ai-safety': 10,
    compliance: 0,
    design: 0,
    finance: 0,
    operations: 0,
  })
  const [personalRevetting, setPersonalRevetting] = useState(true)
  const [companyName, setCompanyName] = useState('')
  const [workEmail, setWorkEmail] = useState('')
  const [notes, setNotes] = useState('')
  const [submittedRef, setSubmittedRef] = useState<string | null>(null)

  const pinnedSpecialists = useMemo(
    () => specialists.filter((s) => selectedOrderIds.includes(s.id)),
    [specialists, selectedOrderIds],
  )

  const totals = useMemo(() => {
    const bulkHeadcount = Object.values(counts).reduce((sum, n) => sum + n, 0)
    const totalHeadcount = bulkHeadcount + pinnedSpecialists.length
    const bulkMonthlyEst = (Object.entries(counts) as [DomainId, number][]).reduce(
      (sum, [domainId, n]) => sum + n * DOMAIN_MAP[domainId].avgHourlyUsd * 120,
      0,
    )
    const pinnedMonthlyEst = pinnedSpecialists.reduce((sum, s) => sum + s.monthlyRate, 0)
    const revettingOneTime = personalRevetting ? totalHeadcount * REVETTING_FEE_PER_CANDIDATE : 0
    return {
      totalHeadcount,
      monthlyEst: bulkMonthlyEst + pinnedMonthlyEst,
      revettingOneTime,
    }
  }, [counts, pinnedSpecialists, personalRevetting])

  const applyPreset = (presetId: string) => {
    const preset = ENTERPRISE_PRESETS.find((p) => p.id === presetId)
    if (!preset) return
    const fresh: Record<DomainId, number> = {
      engineering: 0,
      legal: 0,
      security: 0,
      'ai-safety': 0,
      compliance: 0,
      design: 0,
      finance: 0,
      operations: 0,
    }
    ;(Object.entries(preset.counts) as [DomainId, number][]).forEach(([k, v]) => {
      fresh[k] = v
    })
    setCounts(fresh)
    setPersonalRevetting(preset.personalRevetting)
  }

  const updateCount = (domainId: DomainId, value: number) => {
    setCounts((prev) => ({
      ...prev,
      [domainId]: Math.max(0, Math.min(200, value)),
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (totals.totalHeadcount === 0) return
    setSubmittedRef(`REQ-${Math.floor(10000 + Math.random() * 89999)}`)
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      <div>
        <span className="font-hand text-[22px] font-semibold text-[#5C5C58] sm:text-[26px]">
          Corporate &amp; enterprise staffing
        </span>
        <h1 className="text-[34px] leading-[1.08] font-extrabold tracking-[-0.035em] text-[#111111] sm:text-[54px] sm:leading-[1.05]">
          Bulk &amp; Individual{' '}
          <span className="inline-block rotate-1 rounded-xl bg-[#7EC8FF] px-2.5 py-0.5 text-[26px] sm:rounded-2xl sm:px-3 sm:text-[42px]">
            Orders
          </span>
        </h1>
      </div>

      {/* Quick Presets — horizontal strip on mobile */}
      <div className="no-scrollbar -mx-4 mt-7 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:gap-2.5 sm:px-0">
        {ENTERPRISE_PRESETS.map((preset) => (
          <button
            key={preset.id}
            onClick={() => applyPreset(preset.id)}
            className="shrink-0 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-[#111111] shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition hover:bg-[#C4F041]"
          >
            {preset.name}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* Bulk mix card */}
          <div className="rounded-[24px] bg-white p-5 sm:rounded-[32px] sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-[20px] font-bold">Custom domain mix</h2>
              <button
                onClick={() =>
                  setCounts({
                    engineering: 0,
                    legal: 0,
                    security: 0,
                    'ai-safety': 0,
                    compliance: 0,
                    design: 0,
                    finance: 0,
                    operations: 0,
                  })
                }
                className="text-[12px] font-semibold text-[#7A7A73] hover:text-[#111111]"
              >
                Clear
              </button>
            </div>

            <div className="mt-5 space-y-2.5">
              {DOMAINS.map((domain) => {
                const count = counts[domain.id]
                return (
                  <div
                    key={domain.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#F0F0EE] px-4 py-3"
                  >
                    <div>
                      <div className="text-[14px] font-bold text-[#111111]">{domain.label}</div>
                      <div className="font-mono text-[11px] text-[#5C5C58]">
                        {domain.benchCount} ready · ~${domain.avgHourlyUsd}/hr
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateCount(domain.id, count - 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111111] hover:bg-[#111111] hover:text-white"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <input
                        type="number"
                        min={0}
                        max={200}
                        value={count}
                        onChange={(e) => updateCount(domain.id, Number(e.target.value) || 0)}
                        className="w-12 rounded-xl bg-white py-1 text-center font-mono text-[13px] font-semibold outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => updateCount(domain.id, count + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111111] hover:bg-[#111111] hover:text-white"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => updateCount(domain.id, count + 10)}
                        className="rounded-full bg-[#C4F041] px-2.5 py-1 font-mono text-[10px] font-bold text-[#111111]"
                      >
                        +10
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Pinned individuals */}
          <div className="rounded-[24px] bg-white p-5 sm:rounded-[32px] sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-[18px] font-bold">
                Pinned from Bench ({pinnedSpecialists.length})
              </h2>
              <button
                onClick={onGoToBench}
                className="text-[12px] font-semibold underline underline-offset-4"
              >
                + Pick candidates
              </button>
            </div>
            {pinnedSpecialists.length === 0 ? (
              <p className="mt-3 text-[13px] text-[#5C5C58]">
                None pinned yet—order by domain count above or hand-pick individuals from The Bench.
              </p>
            ) : (
              <div className="mt-4 space-y-2">
                {pinnedSpecialists.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between rounded-2xl bg-[#F0F0EE] px-4 py-2.5"
                  >
                    <div>
                      <div className="text-[13px] font-bold">{s.name}</div>
                      <div className="text-[11px] text-[#5C5C58]">{s.role}</div>
                    </div>
                    <button
                      onClick={() => onRemoveOrderSpecialist(s.id)}
                      className="p-1.5 text-[#7A7A73] hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Premium Personal Re-Vetting Card */}
          <label className="flex cursor-pointer items-start gap-3.5 rounded-[24px] bg-[#FF8A4C] p-5 text-[#111111] sm:gap-4 sm:rounded-[32px] sm:p-7">
            <input
              type="checkbox"
              checked={personalRevetting}
              onChange={(e) => setPersonalRevetting(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#111111]"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-[20px] font-extrabold">
                <ShieldCheck className="h-5 w-5" />
                Premium: Personal 1:1 re-vetting
                <span className="rounded-full bg-[#111111] px-2.5 py-0.5 font-mono text-[11px] text-white">
                  +${REVETTING_FEE_PER_CANDIDATE}/person
                </span>
              </div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#111111]/80">
                Offload final candidate interviews completely. Hawen interviews everyone against
                your custom rubric and hands back signed dossiers.
              </p>
            </div>
          </label>
        </div>

        {/* Sticky Order Card */}
        <div className="lg:col-span-5">
          <div className="rounded-[24px] bg-[#111111] p-6 text-white shadow-[0_24px_60px_rgba(0,0,0,0.16)] sm:rounded-[32px] sm:p-7 lg:sticky lg:top-24">
            {submittedRef ? (
              <div className="space-y-4">
                <span className="rounded-full bg-[#C4F041] px-3 py-1 font-mono text-[11px] font-bold text-[#111111]">
                  SUBMITTED
                </span>
                <h3 className="text-[36px] font-extrabold">{submittedRef}</h3>
                <p className="text-[14px] text-white/70">
                  Queued {totals.totalHeadcount} specialists for <strong>{companyName}</strong>.
                  Dossiers will arrive at <strong>{workEmail}</strong> within 24–72 hours.
                </p>
                <button
                  onClick={() => setSubmittedRef(null)}
                  className="rounded-full bg-white/10 px-5 py-2.5 text-[13px] font-semibold text-white"
                >
                  Edit requisition
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="font-hand text-[24px] text-[#7EC8FF]">Requisition summary</div>
                <div className="text-[40px] font-extrabold tracking-tight">
                  {totals.totalHeadcount} people
                </div>
                <div className="space-y-2 border-y border-white/10 py-4 text-[13px]">
                  <div className="flex justify-between text-white/70">
                    <span>Est. monthly engagement</span>
                    <span className="font-mono text-white">
                      ${totals.monthlyEst.toLocaleString()}/mo
                    </span>
                  </div>
                  <div className="flex justify-between text-[#FF8A4C]">
                    <span>Personal 1:1 re-vetting</span>
                    <span className="font-mono">
                      {personalRevetting ? `$${totals.revettingOneTime.toLocaleString()}` : '$0'}
                    </span>
                  </div>
                </div>

                <input
                  required
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Company name"
                  className="w-full rounded-2xl bg-white/[0.08] px-4 py-3 text-[14px] text-white placeholder-white/45 outline-none focus:ring-2 focus:ring-[#C4F041]"
                />
                <input
                  required
                  type="email"
                  value={workEmail}
                  onChange={(e) => setWorkEmail(e.target.value)}
                  placeholder="Work email"
                  className="w-full rounded-2xl bg-white/[0.08] px-4 py-3 text-[14px] text-white placeholder-white/45 outline-none focus:ring-2 focus:ring-[#C4F041]"
                />
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Custom rubric or timezones (optional)"
                  className="w-full rounded-2xl bg-white/[0.08] px-4 py-3 text-[14px] text-white placeholder-white/45 outline-none focus:ring-2 focus:ring-[#C4F041]"
                />

                <button
                  type="submit"
                  disabled={totals.totalHeadcount === 0}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C4F041] py-3.5 text-[14px] font-bold text-[#111111] transition hover:brightness-95 disabled:opacity-40"
                >
                  Submit bulk requisition
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
