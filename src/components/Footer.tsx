import type { NavRoute } from '../data/hawenData'

interface FooterProps {
  onNavigate: (route: NavRoute) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="px-4 pt-4 pb-8 sm:px-6 sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-[28px] bg-white px-6 py-8 sm:flex-row sm:items-center sm:gap-8 sm:rounded-[32px] sm:px-10 sm:py-10">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111]">
            <span className="h-3 w-3 rounded-[3px] bg-[#C4F041]" />
          </span>
          <div>
            <div className="text-[16px] font-bold tracking-tight text-[#111111]">
              Hawen<span className="font-medium text-[#7A7A73]">.dev</span>
            </div>
            <div className="text-[12px] text-[#7A7A73]">
              AI-vetted specialists &amp; Blocks for builders.
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-6 text-[13px] font-medium text-[#5C5C58]">
          <button onClick={() => onNavigate('blocks')} className="hover:text-[#111111]">
            Blocks
          </button>
          <button onClick={() => onNavigate('bench')} className="hover:text-[#111111]">
            The Bench
          </button>
          <button onClick={() => onNavigate('enterprise')} className="hover:text-[#111111]">
            Enterprise
          </button>
          <button onClick={() => onNavigate('apply')} className="hover:text-[#111111]">
            Apply
          </button>
        </div>

        <div className="font-mono text-[11px] text-[#7A7A73]">© 2026 Hawen.dev</div>
      </div>
    </footer>
  )
}
