import { useState } from 'react'
import { ApplyView } from './components/ApplyView'
import { BenchView } from './components/BenchView'
import { BlackBlocksView } from './components/BlackBlocksView'
import { EnterpriseView } from './components/EnterpriseView'
import { Footer } from './components/Footer'
import { HomeView } from './components/HomeView'
import { Navbar } from './components/Navbar'
import {
  INITIAL_BENCH,
  type DomainId,
  type NavRoute,
  type Specialist,
} from './data/hawenData'

export function App() {
  const [route, setRoute] = useState<NavRoute>('home')
  const [benchDomainFilter, setBenchDomainFilter] = useState<DomainId | 'all'>('all')
  const [specialists, setSpecialists] = useState<Specialist[]>(INITIAL_BENCH)
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([])

  const handleNavigate = (next: NavRoute) => {
    setRoute(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectDomainOnBench = (domain: DomainId) => {
    setBenchDomainFilter(domain)
    handleNavigate('bench')
  }

  const handleToggleOrderSpecialist = (id: string) => {
    setSelectedOrderIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const handleAddSpecialistToBench = (newPerson: Specialist) => {
    setSpecialists((prev) => [newPerson, ...prev])
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F0F0EE] text-[#111111]">
      <Navbar
        route={route}
        onNavigate={handleNavigate}
        benchOrderCount={selectedOrderIds.length}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onSelectDomainOnBench={handleSelectDomainOnBench}
          />
        )}

        {route === 'blocks' && <BlackBlocksView />}

        {route === 'bench' && (
          <BenchView
            specialists={specialists}
            initialDomainFilter={benchDomainFilter}
            selectedOrderIds={selectedOrderIds}
            onToggleOrderSpecialist={handleToggleOrderSpecialist}
            onGoToEnterprise={() => handleNavigate('enterprise')}
          />
        )}

        {route === 'enterprise' && (
          <EnterpriseView
            specialists={specialists}
            selectedOrderIds={selectedOrderIds}
            onRemoveOrderSpecialist={handleToggleOrderSpecialist}
            onGoToBench={() => handleNavigate('bench')}
          />
        )}

        {route === 'apply' && (
          <ApplyView
            onAddSpecialistToBench={handleAddSpecialistToBench}
            onViewBench={handleSelectDomainOnBench}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}

export default App
