import type { NavRoute } from '../data/hawenData'

interface FooterProps {
  onNavigate: (route: NavRoute) => void
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="px-4 pt-4 pb-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-8 rounded-[32px] bg-white px-8 py-10 sm:flex-row sm:items-center sm:px-10">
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
