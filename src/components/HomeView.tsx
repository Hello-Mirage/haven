import { ArrowRight, ArrowUpRight, Check, Layers, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { useState } from 'react'
import { DOMAINS, type DomainId, type NavRoute } from '../data/hawenData'
import { HandCircle, HandLoopArrow, HandSparkle, HandSquiggle, HandUnderline } from './HandDrawn'

interface HomeViewProps {
  onNavigate: (route: NavRoute) => void
  onSelectDomainOnBench: (domain: DomainId) => void
}

const TOTAL_BENCH = DOMAINS.reduce((sum, d) => sum + d.benchCount, 0)

export function HomeView({ onNavigate, onSelectDomainOnBench }: HomeViewProps) {
  const [previewSize, setPreviewSize] = useState<10 | 25 | 50 | 100>(25)
  const [stageTick, setStageTick] = useState(0)

  const previewMonthly: Record<10 | 25 | 50 | 100, string> = {
    10: '$3,900',
    25: '$8,750',
    50: '$16,200',
    100: '$30,100',
  }

  const handlePreviewSize = (sz: 10 | 25 | 50 | 100) => {
    setPreviewSize(sz)
    setStageTick((t) => t + 1)
  }

  return (
    <div className="bg-[#F0F0EE] text-[#111111]">
      {/* HERO — blocky animated tiles + hand-drawn lines & annotations */}
      <section className="relative overflow-hidden px-4 pt-8 pb-14 sm:px-6 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
        {/* Orbiting tactile geometric blocks */}
        <div
          className="animate-float-block pointer-events-none absolute top-14 left-[5%] hidden h-16 w-16 rounded-2xl bg-[#C4F041] shadow-[0_12px_28px_rgba(196,240,65,0.35)] lg:block"
          style={{ '--r': '-12deg' } as React.CSSProperties}
        />
        <div
          className="animate-float-block-slow pointer-events-none absolute top-44 left-[9%] hidden h-9 w-9 rounded-full bg-[#111111] lg:block"
          style={{ '--r': '0deg' } as React.CSSProperties}
        />
        <div
          className="animate-float-block-slow pointer-events-none absolute top-64 left-[4%] hidden h-10 w-10 rounded-xl border-2 border-[#111111] bg-white lg:block"
          style={{ '--r': '18deg' } as React.CSSProperties}
        />

        <div
          className="animate-float-block-slow pointer-events-none absolute top-16 right-[6%] hidden h-14 w-14 rounded-full bg-[#7EC8FF] shadow-[0_12px_28px_rgba(126,200,255,0.35)] lg:block"
          style={{ '--r': '8deg' } as React.CSSProperties}
        />
        <div
          className="animate-float-block pointer-events-none absolute top-48 right-[9%] hidden h-12 w-12 rounded-2xl bg-[#FF8A4C] shadow-[0_12px_28px_rgba(255,138,76,0.35)] lg:block"
          style={{ '--r': '14deg' } as React.CSSProperties}
        />
        <HandSparkle
          color="#111111"
          className="absolute top-36 right-[17%] hidden h-9 w-9 lg:block"
        />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="block-pop inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-[12px] font-medium text-[#111111] shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
            <span className="h-2 w-2 rounded-full bg-[#C4F041] ring-2 ring-[#111111]" />
            <span>{TOTAL_BENCH.toLocaleString()}+ AI-vetted specialists on standby</span>
          </div>

          <h1 className="reveal reveal-1 mt-6 text-[34px] leading-[1.12] font-extrabold tracking-[-0.04em] text-[#111111] sm:mt-8 sm:text-[62px] sm:leading-[1.08] lg:text-[76px]">
            Solo dev energy.
            <br />
            An{' '}
            <span className="relative inline-block">
              <span
                className="block-pop inline-block rounded-xl bg-[#C4F041] px-2.5 py-0.5 text-[#111111] sm:rounded-2xl sm:px-3.5"
                style={{ '--r': '-2deg', animationDelay: '0.18s' } as React.CSSProperties}
              >
                entire team
              </span>
              <HandUnderline
                color="#111111"
                className="absolute -bottom-2.5 left-1 w-full sm:-bottom-3"
              />
            </span>{' '}
            of
            <br />
            <span
              className="block-pop inline-block rounded-xl bg-[#111111] px-2.5 py-0.5 text-white sm:rounded-2xl sm:px-3.5"
              style={{ '--r': '1.5deg', animationDelay: '0.3s' } as React.CSSProperties}
            >
              10 to 200
            </span>{' '}
            on call.
          </h1>

          <p className="reveal reveal-2 mx-auto mt-7 max-w-xl text-[15px] leading-[1.6] text-[#5C5C58] sm:mt-9 sm:text-[18px] sm:leading-[1.65]">
            You build the product. We keep legal, security, AI safety, and compliance{' '}
            <span className="font-hand text-[24px] font-bold text-[#111111] sm:text-[28px]">
              ready on the bench
            </span>{' '}
            — monthly Blocks for solo founders, or bulk custom squads for enterprise.
          </p>

          <div className="reveal reveal-3 relative mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center">
            {/* Hand-drawn annotation + looping arrow pointing to preview stage */}
            <div className="pointer-events-none absolute -bottom-16 left-4 hidden flex-col items-start lg:flex">
              <span className="font-hand -rotate-6 text-[22px] font-bold text-[#111111]">
                click to resize!
              </span>
              <HandLoopArrow color="#111111" className="ml-8 h-14 w-16" />
            </div>

            <button
              onClick={() => onNavigate('blocks')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111111] px-6 py-3.5 text-[14px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.03] hover:bg-[#262624] sm:w-auto"
            >
              Build a Block
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('enterprise')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14px] font-semibold text-[#111111] shadow-[0_4px_14px_rgba(0,0,0,0.06)] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-[1.03] sm:w-auto"
            >
              Enterprise bulk order
            </button>
            <button
              onClick={() => onNavigate('apply')}
              className="px-4 py-2 text-[14px] font-semibold text-[#5C5C58] transition hover:text-[#111111] sm:py-3"
            >
              Drop resume →
            </button>
          </div>
        </div>

        {/* Interactive Product Stage Preview Card with staggered blocky tile pops */}
        <div className="reveal reveal-3 mx-auto mt-10 max-w-5xl rounded-[24px] bg-[#111111] p-4 text-white shadow-[0_30px_80px_rgba(0,0,0,0.18)] sm:mt-16 sm:rounded-[32px] sm:p-8">
          <div className="flex flex-col items-start justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:gap-4 sm:pb-5">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#FF8A4C]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C4F041]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#7EC8FF]" />
              </div>
              <span className="font-mono text-[11px] text-white/60 sm:text-[12px]">
                hawen.dev / block / {previewSize}-units
              </span>
            </div>

            <div className="flex w-full items-center justify-between gap-1 rounded-full bg-white/[0.08] p-1 sm:w-auto sm:justify-start sm:gap-1.5">
              {([10, 25, 50, 100] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => handlePreviewSize(sz)}
                  className={`flex-1 rounded-full px-2.5 py-1.5 font-mono text-[11px] font-medium transition-transform active:scale-95 sm:flex-none sm:px-3 sm:py-1 ${
                    previewSize === sz
                      ? 'bg-[#C4F041] text-[#111111]'
                      : 'text-white/65 hover:text-white'
                  }`}
                >
                  {sz} ppl
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-5">
              <div className="font-hand text-[26px] text-[#C4F041]">Instant team coverage</div>
              <div
                key={`price-${stageTick}`}
                className="block-pop mt-1 text-[40px] font-extrabold tracking-tight sm:text-[48px]"
              >
                {previewMonthly[previewSize]}
                <span className="ml-1.5 text-[16px] font-medium text-white/50">/mo</span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-white/65">
                One subscription activates {previewSize} AI-vetted specialists across engineering,
                legal, security, AI safety, compliance, design, finance, and ops.
              </p>
              <button
                onClick={() => onNavigate('blocks')}
                className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[#C4F041] px-4 py-2 text-[13px] font-semibold text-[#111111] transition hover:scale-[1.03] hover:brightness-95"
              >
                Customize {previewSize}-person block
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Staggered tactile domain blocks */}
            <div
              key={`grid-${stageTick}`}
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:col-span-7"
            >
              {DOMAINS.map((domain, idx) => {
                const bg =
                  idx % 4 === 0
                    ? 'bg-white text-[#111111]'
                    : idx % 4 === 1
                      ? 'bg-[#C4F041] text-[#111111]'
                      : idx % 4 === 2
                        ? 'bg-[#7EC8FF] text-[#111111]'
                        : 'bg-[#FF8A4C] text-[#111111]'
                return (
                  <button
                    key={domain.id}
                    onClick={() => onSelectDomainOnBench(domain.id)}
                    style={{ animationDelay: `${idx * 45}ms` }}
                    className={`block-pop block-card-hover rounded-2xl p-3.5 text-left ${bg}`}
                  >
                    <div className="font-mono text-[10px] font-semibold opacity-70">
                      {domain.code}
                    </div>
                    <div className="mt-2 text-[14px] font-bold leading-tight">
                      {domain.shortLabel}
                    </div>
                    <div className="mt-1 font-mono text-[11px] opacity-75">
                      {domain.benchCount} ready
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PAIN → SOLUTION NARRATIVE with hand-drawn circle + squiggle */}
      <section className="mx-auto max-w-5xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:py-28">
        <div className="inline-flex flex-col items-center">
          <p className="font-hand text-[24px] font-semibold text-[#5C5C58] sm:text-[28px]">
            The new reality of building
          </p>
          <HandSquiggle color="#111111" className="mt-1 h-4 w-28 opacity-40 sm:w-32" />
        </div>

        <h2 className="mt-4 text-[28px] leading-[1.2] font-extrabold tracking-[-0.03em] text-[#111111] sm:text-[52px] sm:leading-[1.15]">
          Shipping fast used to break when{' '}
          <span className="inline-block -rotate-1 rounded-lg bg-[#FF8A4C]/30 px-2 sm:rounded-xl sm:px-2.5">legal</span>,{' '}
          <span className="inline-block rotate-1 rounded-lg bg-[#7EC8FF]/40 px-2 sm:rounded-xl sm:px-2.5">security</span>, or{' '}
          <span className="inline-block -rotate-1 rounded-lg bg-[#C4F041]/60 px-2 sm:rounded-xl sm:px-2.5">AI safety</span>{' '}
          got in the way.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-relaxed text-[#5C5C58]">
          Hawen.dev removes the hiring bottleneck entirely. Every domain is AI-screened,
          AI-interviewed, and benched in advance—so both solo founders and large companies deploy
          verified people in hours instead of months.
        </p>

        {/* Stats with hand-drawn circle highlight on the signature metric */}
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          <div className="block-card-hover rounded-[28px] bg-white px-6 py-8">
            <div className="text-[38px] font-extrabold tracking-tight text-[#111111]">4,144+</div>
            <div className="mt-1 text-[13px] font-medium text-[#5C5C58]">
              Vetted specialists on standby
            </div>
          </div>

          <div className="block-card-hover relative rounded-[28px] bg-white px-6 py-8">
            <div className="relative inline-block">
              <span className="relative z-10 text-[38px] font-extrabold tracking-tight text-[#111111]">
                10–200
              </span>
              <HandCircle
                color="#C4F041"
                className="absolute top-1/2 left-1/2 h-[74px] w-[178px] -translate-x-1/2 -translate-y-1/2"
              />
            </div>
            <div className="mt-1 text-[13px] font-medium text-[#5C5C58]">
              Team size inside one Block
            </div>
          </div>

          <div className="block-card-hover rounded-[28px] bg-white px-6 py-8">
            <div className="text-[38px] font-extrabold tracking-tight text-[#111111]">24–72h</div>
            <div className="mt-1 text-[13px] font-medium text-[#5C5C58]">
              Bulk enterprise deployment SLA
            </div>
          </div>
        </div>
      </section>

      {/* STICKY-STACK FEATURE CARDS with rippling blocky tiles */}
      <section className="mx-auto max-w-5xl px-4 pb-24 sm:px-6">
        <div className="mb-10 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <div className="font-hand text-[26px] font-semibold text-[#5C5C58]">
              Everything in one place
            </div>
            <h2 className="text-[32px] font-extrabold tracking-[-0.03em] sm:text-[44px]">
              Four pillars of Hawen.dev
            </h2>
          </div>
          <span className="font-mono text-[12px] text-[#5C5C58]">Scroll to stack ↓</span>
        </div>

        <div className="space-y-5 sm:space-y-6">
          {/* Card 01: Blocks with live rippling tile wave */}
          <div className="rounded-[24px] bg-[#111111] p-6 text-white shadow-[0_24px_60px_rgba(0,0,0,0.18)] sm:rounded-[32px] sm:p-12 md:sticky md:top-24">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] text-[#C4F041]">
                  <Layers className="h-3.5 w-3.5" /> 01 / BLOCKS
                </span>
                <h3 className="mt-5 text-[30px] leading-[1.1] font-extrabold tracking-tight sm:text-[40px]">
                  An entire 10–200 person team for solo devs.
                </h3>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/70">
                  Dial up engineering, legal, AppSec, AI safety, compliance, design, finance, and
                  ops under one monthly subscription. Scale your block smoothly as your product
                  grows.
                </p>
                <button
                  onClick={() => onNavigate('blocks')}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#C4F041] px-5 py-2.5 text-[13px] font-semibold text-[#111111] transition hover:scale-[1.03]"
                >
                  Open configurator
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-5 gap-2.5 md:col-span-5">
                {Array.from({ length: 20 }).map((_, i) => (
                  <div
                    key={i}
                    style={{ animationDelay: `${(i % 5) * 0.16 + Math.floor(i / 5) * 0.12}s` }}
                    className={`animate-tile-wave aspect-square rounded-xl ${
                      i % 5 === 0
                        ? 'bg-[#C4F041]'
                        : i % 4 === 0
                          ? 'bg-[#7EC8FF]'
                          : i % 3 === 0
                            ? 'bg-[#FF8A4C]'
                            : 'bg-white/15'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Card 02: AI Resume + Interview Bench */}
          <div className="rounded-[24px] bg-[#C4F041] p-6 text-[#111111] shadow-[0_24px_60px_rgba(0,0,0,0.12)] sm:rounded-[32px] sm:p-12 md:sticky md:top-28">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111111]/10 px-3 py-1 font-mono text-[11px] font-semibold">
                  <Sparkles className="h-3.5 w-3.5" /> 02 / AI-VETTED BENCH
                </span>
                <h3 className="mt-5 text-[30px] leading-[1.1] font-extrabold tracking-tight sm:text-[40px]">
                  Resume check + AI interview before day one.
                </h3>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#111111]/75">
                  Specialists from every discipline drop their resume, pass our automated domain
                  rubric audit, complete a structured AI interview, and enter The Bench ready for
                  instant deployment.
                </p>
                <button
                  onClick={() => onNavigate('apply')}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:scale-[1.03]"
                >
                  Try AI vetting flow
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-3 md:col-span-5">
                {[
                  { label: 'AI Resume Score', value: '96 / 100' },
                  { label: 'Domain AI Interview', value: '94 / 100' },
                  { label: 'Bench Status', value: 'Ready now' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="block-card-hover flex items-center justify-between rounded-2xl bg-[#111111] px-5 py-4 text-white"
                  >
                    <span className="text-[13px] text-white/75">{row.label}</span>
                    <span className="font-mono text-[14px] font-semibold text-[#C4F041]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 03: Enterprise Bulk Orders */}
          <div className="rounded-[24px] bg-[#7EC8FF] p-6 text-[#111111] shadow-[0_24px_60px_rgba(0,0,0,0.12)] sm:rounded-[32px] sm:p-12 md:sticky md:top-32">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111111]/10 px-3 py-1 font-mono text-[11px] font-semibold">
                  <Users className="h-3.5 w-3.5" /> 03 / ENTERPRISE BULK
                </span>
                <h3 className="mt-5 text-[30px] leading-[1.1] font-extrabold tracking-tight sm:text-[40px]">
                  Order 10 here, 10 there—in any mix.
                </h3>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#111111]/75">
                  Corporate teams pull individual specialists or assemble custom bulk squads off
                  The Bench: 10 engineers, 10 legal counsel, 10 safety evaluators, 10 security
                  auditors.
                </p>
                <button
                  onClick={() => onNavigate('enterprise')}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:scale-[1.03]"
                >
                  Open bulk builder
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2.5 md:col-span-5">
                {['10× Engineers', '10× Legal', '10× Security', '10× AI Safety', '+ Custom'].map(
                  (pill, i) => (
                    <span
                      key={pill}
                      style={{ transform: `rotate(${i % 2 === 0 ? -2 : 2}deg)` }}
                      className="block-card-hover rounded-full bg-white px-4 py-2.5 text-[13px] font-bold text-[#111111] shadow-sm"
                    >
                      {pill}
                    </span>
                  ),
                )}
              </div>
            </div>
          </div>

          {/* Card 04: Premium Personal Re-Vetting */}
          <div className="rounded-[24px] bg-[#FF8A4C] p-6 text-[#111111] shadow-[0_24px_60px_rgba(0,0,0,0.12)] sm:rounded-[32px] sm:p-12 md:sticky md:top-36">
            <div className="grid gap-8 md:grid-cols-12 md:items-center">
              <div className="md:col-span-7">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#111111]/10 px-3 py-1 font-mono text-[11px] font-semibold">
                  <ShieldCheck className="h-3.5 w-3.5" /> 04 / PREMIUM ADD-ON
                </span>
                <h3 className="mt-5 text-[30px] leading-[1.1] font-extrabold tracking-tight sm:text-[40px]">
                  Offload every personal interview to us.
                </h3>
                <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-[#111111]/80">
                  Don’t want your leads burning weeks re-vetting candidates? Add our dedicated 1:1
                  personal interview tier—we score every candidate against your rubric and hand back
                  signed dossiers.
                </p>
                <button
                  onClick={() => onNavigate('enterprise')}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-[13px] font-semibold text-white transition hover:scale-[1.03]"
                >
                  Add personal re-vetting
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="block-card-hover space-y-2.5 rounded-3xl bg-white/95 p-5 text-[13px] font-medium md:col-span-5">
                {[
                  'Dedicated 1:1 personal interview',
                  'Custom company rubric scoring',
                  'Signed executive candidate dossier',
                  'Free 24-hour replacement guarantee',
                ].map((line) => (
                  <div key={line} className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#111111] text-[#C4F041]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{line}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL MONOLITH CTA with playful floating shapes & sparkle */}
      <section className="px-4 pb-6 sm:px-6 sm:pb-8">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[28px] bg-[#111111] px-6 py-14 text-center text-white sm:rounded-[36px] sm:px-8 sm:py-24">
          <div
            className="animate-float-block pointer-events-none absolute -top-6 left-10 hidden h-20 w-20 rounded-3xl bg-[#C4F041] opacity-90 md:block"
            style={{ '--r': '14deg' } as React.CSSProperties}
          />
          <div
            className="animate-float-block-slow pointer-events-none absolute -right-4 bottom-8 hidden h-20 w-20 rounded-full bg-[#7EC8FF] opacity-85 md:block"
            style={{ '--r': '-8deg' } as React.CSSProperties}
          />
          <HandSparkle
            color="#C4F041"
            className="absolute top-12 right-16 hidden h-10 w-10 md:block"
          />

          <p className="font-hand text-[24px] text-[#C4F041] sm:text-[28px]">Ready when you are</p>
          <h2 className="mx-auto mt-2 max-w-2xl text-[30px] leading-[1.12] font-extrabold tracking-[-0.03em] sm:text-[56px] sm:leading-[1.08]">
            Stop building without the{' '}
            <span className="relative inline-block">
              team
              <HandUnderline color="#C4F041" className="absolute -bottom-2 left-0 w-full" />
            </span>{' '}
            you deserve.
          </h2>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              onClick={() => onNavigate('blocks')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#C4F041] px-7 py-3.5 text-[14px] font-bold text-[#111111] transition hover:scale-[1.03] hover:brightness-95 sm:w-auto"
            >
              Configure a Block
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('bench')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white/10 px-7 py-3.5 text-[14px] font-semibold text-white transition hover:scale-[1.03] hover:bg-white/20 sm:w-auto"
            >
              Browse The Bench
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
