import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, ArrowLeftRight, Target, ArrowUpRight, ChevronRight } from 'lucide-react'
import MainLayout from '../components/MainLayout'
import TopAppBar from '../components/TopAppBar'
import { Card, Badge } from '../components/FormControls'
import { useAuth } from '../auth/AuthContext'
import { api } from '../api/client'
import { Recommendation } from '../types'

interface PortfolioSummary {
  total_value: number
  change_pct: number
}

export default function Home() {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [summary, setSummary] = useState<PortfolioSummary>({ total_value: 0, change_pct: 0 })
  const [rec, setRec] = useState<Recommendation | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get<PortfolioSummary>('/portfolio/summary'),
      api.get<Recommendation[]>('/recommendations'),
    ])
      .then(([s, recs]) => {
        setSummary(s)
        setRec(recs[0] ?? null)
      })
      .finally(() => setLoading(false))
  }, [])

  const quickActions = [
    { label: 'Tambah Aset', icon: Plus, to: '/add-asset', primary: true },
    { label: 'Transaksi', icon: ArrowLeftRight, to: '/add-transaction' },
    { label: 'Target Keuangan', icon: Target, to: '/goals' },
  ]

  return (
    <MainLayout>
      <TopAppBar showNotification hasUnread />
      <div className="px-5 pt-6 flex items-center justify-between pb-2">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">
            Halo, {user?.full_name?.split(' ')[0] ?? 'Investor'}
          </h1>
          <p className="text-sm text-text-secondary">Selamat datang kembali</p>
        </div>
      </div>

      <div className="px-5 flex flex-col gap-8 pt-4">
        {/* Portfolio Card */}
        <Card className="p-6 flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute w-32 h-32 rounded-full bg-accent-blue opacity-50 blur-2xl -right-10 -top-10" />
          <div className="flex justify-between items-start relative z-10">
            <span className="text-base text-text-secondary">Total Portofolio</span>
            <Badge tone="neutral">30 Hari</Badge>
          </div>
          <div className="relative z-10">
            <p className="text-[40px] leading-none font-bold tracking-tight text-text-strong">
              {loading ? '···' : formatRupiah(summary.total_value)}
            </p>
          </div>
          <div className="relative z-10">
            <Badge tone={summary.change_pct >= 0 ? 'success' : 'danger'}>
              <ArrowUpRight size={12} />
              {summary.change_pct >= 0 ? '+' : ''}
              {summary.change_pct}% hari ini
            </Badge>
          </div>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          {quickActions.map(({ label, icon: Icon, to, primary }) => (
            <button
              key={label}
              onClick={() => navigate(to)}
              className="flex flex-col items-center justify-center gap-2 p-4 bg-surface rounded-card shadow-card-sm h-32"
            >
              <span
                className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  primary ? 'bg-navy' : 'bg-input'
                }`}
              >
                <Icon size={18} color={primary ? '#FFFFFF' : '#00020A'} />
              </span>
              <span className="text-sm font-medium text-text-strong text-center leading-tight">
                {label}
              </span>
            </button>
          ))}
        </div>

        {/* AI Recommendation */}
        <div className="flex flex-col gap-4 pb-4">
          <div className="flex justify-between items-end">
            <h3 className="text-xl font-semibold text-text-primary">Rekomendasi AI</h3>
            <button
              onClick={() => navigate('/recommendations')}
              className="text-xs font-semibold text-text-secondary uppercase tracking-wide"
            >
              Lihat Semua
            </button>
          </div>
          {rec && (
            <Card
              as="button"
              className="p-6 flex items-center gap-4 text-left w-full"
            >
              <span className="shrink-0 w-14 h-14 rounded-full bg-success-bg flex items-center justify-center">
                <ArrowUpRight size={20} color="#002214" />
              </span>
              <div className="flex-1 flex flex-col gap-1">
                <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                  {rec.category}
                </span>
                <span className="text-base font-semibold text-text-strong">{rec.title}</span>
                <span className="text-sm text-text-secondary line-clamp-2">{rec.summary}</span>
              </div>
              <ChevronRight size={16} color="#C5C6D0" />
            </Card>
          )}
        </div>
      </div>
    </MainLayout>
  )
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value)
}
