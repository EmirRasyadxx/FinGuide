import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { Plus } from 'lucide-react'
import MainLayout from '../components/MainLayout'
import TopAppBar from '../components/TopAppBar'
import { Card, Badge, EmptyState, Spinner } from '../components/FormControls'
import { api } from '../api/client'
import { Asset } from '../types'
import { formatRupiah } from './Home'

const filters = ['1M', '3B', '1T', 'Semua']

const chartData = [
  { v: 10 }, { v: 12 }, { v: 11 }, { v: 14 }, { v: 13 }, { v: 15 }, { v: 13.29 },
]

export default function Portfolio() {
  const navigate = useNavigate()
  const [assets, setAssets] = useState<Asset[]>([])
  const [filter, setFilter] = useState('Semua')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<Asset[]>('/assets')
      .then(setAssets)
      .finally(() => setLoading(false))
  }, [])

  const totalValue = assets.reduce((sum, a) => sum + a.units * a.current_price, 0)

  return (
    <MainLayout>
      <TopAppBar showBrand showNotification />

      <div className="px-5 pt-8 flex flex-col items-center text-center gap-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
          Total Portofolio
        </span>
        <span className="text-[40px] leading-tight font-bold tracking-tight text-text-primary">
          {formatRupiah(totalValue)}
        </span>
        <Badge tone="success">+2.45%</Badge>
      </div>

      <div className="px-5 pt-6 h-32">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <Line type="monotone" dataKey="v" stroke="#3B82F6" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="px-5 pt-2 pb-6 flex gap-2 overflow-x-auto">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-6 py-2 rounded-pill text-sm whitespace-nowrap transition-colors ${
              filter === f ? 'bg-navy text-white shadow-button' : 'bg-input text-text-secondary'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="px-5 flex flex-col gap-4">
        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : assets.length === 0 ? (
          <EmptyState title="Belum ada aset" description="Tambahkan aset pertama Anda untuk mulai melacak portofolio." />
        ) : (
          assets.map((asset) => (
            <Card key={asset.id} as="button" className="p-6 flex items-center justify-between w-full">
              <div className="flex items-center gap-4">
                <span className="w-12 h-12 rounded-full bg-input flex items-center justify-center text-sm font-semibold text-navy">
                  {asset.name.slice(0, 2).toUpperCase()}
                </span>
                <div className="flex flex-col items-start">
                  <span className="text-xl font-semibold text-text-primary">{asset.name}</span>
                  <span className="text-sm text-text-secondary">{asset.units} Lot</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-xl font-semibold text-text-primary">
                  {formatRupiah(asset.units * asset.current_price)}
                </span>
                <Badge tone={asset.current_price >= asset.buy_price ? 'success' : 'danger'}>
                  {asset.current_price >= asset.buy_price ? '+' : ''}
                  {(((asset.current_price - asset.buy_price) / asset.buy_price) * 100).toFixed(1)}%
                </Badge>
              </div>
            </Card>
          ))
        )}
      </div>

      <button
        onClick={() => navigate('/add-asset')}
        className="fixed bottom-24 right-5 w-14 h-14 rounded-pill bg-navy shadow-button flex items-center justify-center z-20"
        aria-label="Tambah aset"
      >
        <Plus size={22} color="#FFFFFF" />
      </button>
    </MainLayout>
  )
}
