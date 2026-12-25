import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import type { NavRoute } from '../data/hawenData'

interface NavbarProps {
  route: NavRoute
  onNavigate: (route: NavRoute) => void
  benchOrderCount: number
}

const NAV_ITEMS: { id: NavRoute; label: string }[] = [
  { id: 'blocks', label: 'Blocks' },
  { id: 'bench', label: 'The Bench' },
  { id: 'enterprise', label: 'Enterprise' },
  { id: 'apply', label: 'Apply' },
]

export function Navbar({ route, onNavigate, benchOrderCount }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleNav = (id: NavRoute) => {
    onNavigate(id)
    setMobileOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 pb-2 sm:px-6">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full border border-black/[0.07] bg-white/85 px-3 pl-4 shadow-[0_6px_28px_rgba(0,0,0,0.05)] backdrop-blur-md">
        {/* Brand */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#111111]">
            <span className="h-2.5 w-2.5 rounded-[3px] bg-[#C4F041]" />
          </span>
          <span className="text-[16px] font-bold tracking-tight text-[#111111]">
            Hawen<span className="font-medium text-[#7A7A73]">.dev</span>
          </span>
        </button>

        {/* Center pill links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = route === item.id
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition ${
                  active
                    ? 'bg-[#111111] text-white'
                    : 'text-[#5C5C58] hover:bg-[#F0F0EE] hover:text-[#111111]'
                }`}
              >
                {item.label}
                {item.id === 'enterprise' && benchOrderCount > 0 && (
                  <span className="ml-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#C4F041] px-1 font-mono text-[10px] font-semibold text-[#111111]">
                    {benchOrderCount}
                  </span>
                )}
              </button>
            )
          })}
        </nav>

        {/* Single crisp dark pill CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => handleNav('blocks')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C4F041] px-4 py-2 text-[13px] font-semibold text-[#111111] transition hover:brightness-95"
          >
            Deploy Block
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F0F0EE] text-[#111111] md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-5xl rounded-3xl border border-black/[0.08] bg-white p-4 shadow-xl md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`rounded-2xl px-4 py-3 text-left text-sm font-medium ${
                  route === item.id ? 'bg-[#111111] text-white' : 'text-[#5C5C58] hover:bg-[#F0F0EE]'
                }`}
              >
                {item.label}
                {item.id === 'enterprise' && benchOrderCount > 0 && (
                  <span className="ml-2 rounded-full bg-[#C4F041] px-2 py-0.5 font-mono text-[10px] text-[#111111]">
                    {benchOrderCount}
                  </span>
                )}
              </button>
            ))}
            <button
              onClick={() => handleNav('blocks')}
              className="mt-2 rounded-full bg-[#C4F041] py-3 text-sm font-semibold text-[#111111]"
            >
              Deploy Block
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
