import { useEffect, useState } from 'react'
import { PiggyBank, Home as HomeIcon, Plane, MoreVertical, Plus } from 'lucide-react'
import TopAppBar from '../components/TopAppBar'
import { EmptyState, Spinner } from '../components/FormControls'
import Button from '../components/Button'
import { api } from '../api/client'
import { Goal } from '../types'
import { formatRupiah } from './Home'

const iconMap: Record<string, any> = {
  emergency: PiggyBank,
  home: HomeIcon,
  travel: Plane,
}

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<Goal[]>('/goals')
      .then(setGoals)
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="app-shell pb-32">
      <TopAppBar showBrand showNotification />

      <div className="px-5 pt-8 flex items-end justify-between mb-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight text-text-primary">Target Finansial</h1>
          <p className="text-base text-text-secondary">Pantau progres tujuan keuangan Anda.</p>
        </div>
      </div>

      <div className="px-5 flex flex-col gap-5">
        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : goals.length === 0 ? (
          <EmptyState
            icon={<PiggyBank size={24} />}
            title="Belum ada target"
            description="Buat target finansial pertama Anda, misalnya dana darurat atau DP rumah."
          />
        ) : (
          goals.map((g) => {
            const pct = Math.min(100, (g.current_amount / g.target_amount) * 100)
            const Icon = iconMap[g.icon] ?? PiggyBank
            const isOver = pct >= 100
            return (
              <div key={g.id} className="bg-surface rounded-card shadow-card p-6 flex flex-col gap-6 relative overflow-hidden">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-pill bg-input flex items-center justify-center">
                      <Icon size={16} color="#001B44" />
                    </span>
                    <span className="text-xl font-semibold text-text-primary">{g.name}</span>
                  </div>
                  <button>
                    <MoreVertical size={16} color="#75777F" />
                  </button>
                </div>

                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-end">
                    <span className="text-xs font-semibold uppercase tracking-wide text-text-muted">
                      Terkumpul
                    </span>
                    <span className="text-sm text-text-secondary">{pct.toFixed(1)}%</span>
                  </div>
                  <span className="text-2xl font-semibold text-text-primary">
                    {formatRupiah(g.current_amount)}
                  </span>
                  <span className="text-sm text-text-muted">
                    dari target {formatRupiah(g.target_amount)}
                  </span>
                </div>

                <div className="w-full h-1.5 bg-input rounded-pill overflow-hidden">
                  <div
                    className="h-full rounded-pill"
                    style={{ width: `${pct}%`, background: isOver ? '#4EDEA3' : '#BA1A1A' }}
                  />
                </div>

                <div>
                  <span
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-pill text-xs font-semibold"
                    style={{
                      background: isOver ? 'rgba(0,34,20,0.1)' : '#FFDAD6',
                      color: isOver ? '#009768' : '#93000A',
                    }}
                  >
                    {isOver ? 'Target tercapai' : 'Menuju target'}
                  </span>
                </div>
              </div>
            )
          })
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-app mx-auto bg-surface border-t border-border-soft px-5 py-6">
        <Button icon={<Plus size={16} />}>Buat Target Baru</Button>
      </div>
    </div>
  )
}
