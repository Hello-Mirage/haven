import { Check, Plus, Search, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { DOMAINS, DOMAIN_MAP, type DomainId, type Specialist } from '../data/hawenData'

interface BenchViewProps {
  specialists: Specialist[]
  initialDomainFilter: DomainId | 'all'
  selectedOrderIds: string[]
  onToggleOrderSpecialist: (id: string) => void
  onGoToEnterprise: () => void
}

export function BenchView({
  specialists,
  initialDomainFilter,
  selectedOrderIds,
  onToggleOrderSpecialist,
  onGoToEnterprise,
}: BenchViewProps) {
  const [domainFilter, setDomainFilter] = useState<DomainId | 'all'>(initialDomainFilter)
  const [search, setSearch] = useState('')
  const [dossierSpecialist, setDossierSpecialist] = useState<Specialist | null>(null)

  const filtered = useMemo(() => {
    return specialists.filter((s) => {
      if (domainFilter !== 'all' && s.domain !== domainFilter) return false
      if (!search.trim()) return true
      const q = search.toLowerCase()
      return (
        s.name.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.skills.some((sk) => sk.toLowerCase().includes(q)) ||
        DOMAIN_MAP[s.domain].label.toLowerCase().includes(q)
      )
    })
  }, [specialists, domainFilter, search])

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end sm:gap-6">
        <div>
          <span className="font-hand text-[22px] font-semibold text-[#5C5C58] sm:text-[26px]">
            Verified &amp; ready to deploy
          </span>
          <h1 className="text-[34px] leading-[1.08] font-extrabold tracking-[-0.035em] text-[#111111] sm:text-[54px] sm:leading-[1.05]">
            The Bench
          </h1>
        </div>
        {selectedOrderIds.length > 0 && (
          <button
            onClick={onGoToEnterprise}
            className="self-start rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-semibold text-white sm:self-auto"
          >
            {selectedOrderIds.length} pinned to Order →
          </button>
        )}
      </div>

      {/* Filters — horizontal scroll pills on mobile */}
      <div className="mt-7 flex flex-col gap-4 sm:mt-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <button
            onClick={() => setDomainFilter('all')}
            className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${
              domainFilter === 'all'
                ? 'bg-[#111111] text-white'
                : 'bg-white text-[#5C5C58] hover:text-[#111111]'
            }`}
          >
            All ({specialists.length})
          </button>
          {DOMAINS.map((domain) => (
            <button
              key={domain.id}
              onClick={() => setDomainFilter(domain.id)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${
                domainFilter === domain.id
                  ? 'bg-[#111111] text-white'
                  : 'bg-white text-[#5C5C58] hover:text-[#111111]'
              }`}
            >
              {domain.shortLabel}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#7A7A73]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search role, skill, ID..."
            className="w-full rounded-full bg-white py-2.5 pr-4 pl-10 text-[13px] text-[#111111] outline-none focus:ring-2 focus:ring-[#111111]"
          />
        </div>
      </div>

      {/* Clean Rounded Cards Grid */}
      <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((person) => {
          const domain = DOMAIN_MAP[person.domain]
          const isSelected = selectedOrderIds.includes(person.id)
          return (
            <div
              key={person.id}
              className="flex flex-col justify-between rounded-[28px] bg-white p-6 transition hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(0,0,0,0.06)]"
            >
              <div>
                <div className="flex items-start justify-between">
                  <span className="rounded-full bg-[#F0F0EE] px-3 py-1 font-mono text-[10px] font-semibold text-[#111111]">
                    {domain.shortLabel}
                  </span>
                  <span className="rounded-full bg-[#C4F041] px-2.5 py-1 font-mono text-[11px] font-bold text-[#111111]">
                    {person.overallScore}
                  </span>
                </div>

                <h3 className="mt-4 text-[21px] font-bold tracking-tight text-[#111111]">
                  {person.name}
                </h3>
                <p className="text-[13px] text-[#5C5C58]">{person.role}</p>
                <p className="mt-1 font-mono text-[11px] text-[#7A7A73]">
                  {person.location} · {person.id}
                </p>

                <div className="mt-5 flex gap-5 rounded-2xl bg-[#F0F0EE] px-4 py-3 font-mono text-[11px]">
                  <div>
                    <div className="text-[10px] text-[#7A7A73]">RESUME</div>
                    <div className="font-semibold text-[#111111]">{person.resumeScore}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#7A7A73]">INTERVIEW</div>
                    <div className="font-semibold text-[#111111]">{person.interviewScore}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#7A7A73]">RATE</div>
                    <div className="font-semibold text-[#111111]">${person.hourlyRate}/hr</div>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2">
                <button
                  onClick={() => setDossierSpecialist(person)}
                  className="text-[13px] font-semibold text-[#5C5C58] hover:text-[#111111]"
                >
                  View dossier
                </button>
                <button
                  onClick={() => onToggleOrderSpecialist(person.id)}
                  className={`inline-flex items-center gap-1 rounded-full px-4 py-2 text-[12px] font-bold transition ${
                    isSelected
                      ? 'bg-[#111111] text-white'
                      : 'bg-[#F0F0EE] text-[#111111] hover:bg-[#C4F041]'
                  }`}
                >
                  {isSelected ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {isSelected ? 'Pinned' : 'Pin'}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {/* Dossier Modal */}
      {dossierSpecialist && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] bg-white p-6 shadow-2xl sm:rounded-[32px] sm:p-8">
            <div className="flex items-start justify-between">
              <div>
                <span className="rounded-full bg-[#C4F041] px-3 py-1 font-mono text-[10px] font-bold text-[#111111]">
                  {DOMAIN_MAP[dossierSpecialist.domain].shortLabel} · {dossierSpecialist.id}
                </span>
                <h2 className="mt-3 text-[30px] font-extrabold tracking-tight text-[#111111]">
                  {dossierSpecialist.name}
                </h2>
                <p className="text-[14px] text-[#5C5C58]">
                  {dossierSpecialist.role} · {dossierSpecialist.location}
                </p>
              </div>
              <button
                onClick={() => setDossierSpecialist(null)}
                className="rounded-full bg-[#F0F0EE] p-2"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl bg-[#F0F0EE] p-4 text-center font-mono">
              <div>
                <div className="text-[10px] text-[#7A7A73]">OVERALL</div>
                <div className="text-xl font-bold">{dossierSpecialist.overallScore}</div>
              </div>
              <div>
                <div className="text-[10px] text-[#7A7A73]">RESUME</div>
                <div className="text-xl font-bold">{dossierSpecialist.resumeScore}</div>
              </div>
              <div>
                <div className="text-[10px] text-[#7A7A73]">INTERVIEW</div>
                <div className="text-xl font-bold">{dossierSpecialist.interviewScore}</div>
              </div>
            </div>

            <p className="mt-5 text-[14px] leading-relaxed text-[#5C5C58]">
              {dossierSpecialist.summary}
            </p>

            <div className="mt-6">
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#7A7A73]">
                Verified Signals
              </div>
              <ul className="mt-2.5 space-y-1.5 text-[13px] text-[#111111]">
                {dossierSpecialist.verifiedSignals.map((sig, i) => (
                  <li key={i}>• {sig}</li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-3">
              <div className="text-[12px] font-bold uppercase tracking-wider text-[#7A7A73]">
                AI Interview Highlights
              </div>
              {dossierSpecialist.interviewHighlights.map((item, i) => (
                <div key={i} className="rounded-2xl bg-[#F0F0EE] p-4">
                  <div className="flex justify-between gap-3 text-[13px] font-bold">
                    <span>{item.question}</span>
                    <span className="font-mono text-[11px]">{item.score}</span>
                  </div>
                  <p className="mt-1.5 text-[12px] text-[#5C5C58]">{item.answerSummary}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex justify-end gap-2">
              <button
                onClick={() => setDossierSpecialist(null)}
                className="rounded-full bg-[#F0F0EE] px-5 py-2.5 text-[13px] font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  onToggleOrderSpecialist(dossierSpecialist.id)
                  setDossierSpecialist(null)
                }}
                className="rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-semibold text-white"
              >
                {selectedOrderIds.includes(dossierSpecialist.id)
                  ? 'Remove from Order'
                  : 'Pin to Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
