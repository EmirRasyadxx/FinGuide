import { useEffect, useState } from 'react'
import { BarChart, Bar, ResponsiveContainer, XAxis } from 'recharts'
import { TrendingUp, Download, FileSpreadsheet } from 'lucide-react'
import MainLayout from '../components/MainLayout'
import TopAppBar from '../components/TopAppBar'
import { Card, Badge } from '../components/FormControls'
import Button from '../components/Button'
import { api } from '../api/client'
import { formatRupiah } from './Home'

interface ReportData {
  net_change: number
  change_pct: number
  monthly: { month: string; value: number }[]
}

export default function Report() {
  const [data, setData] = useState<ReportData | null>(null)

  useEffect(() => {
    api.get<ReportData>('/report/summary').then(setData)
  }, [])

  return (
    <MainLayout>
      <TopAppBar showBrand showBack={false} />

      <div className="px-5 pt-8 flex flex-col gap-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-text-primary">Laporan</h1>
            <p className="text-sm text-text-secondary">Ringkasan keuangan Anda</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-surface shadow-card-sm rounded-pill text-xs font-semibold">
            Sepanjang Masa
          </button>
        </div>

        <Card className="p-6 flex flex-col gap-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-text-secondary">Perubahan Bersih</span>
            <Badge tone="success">Naik</Badge>
          </div>
          <span className="text-4xl font-bold tracking-tight text-text-primary">
            {data ? `+${formatRupiah(data.net_change)}` : '···'}
          </span>
          <div className="flex justify-end items-center gap-1 text-success text-sm font-medium">
            <TrendingUp size={14} />
            {data?.change_pct ?? 0}%
          </div>
        </Card>

        <Card className="p-6 flex flex-col gap-6">
          <h3 className="text-xl font-semibold text-text-primary">Tren Bulanan</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.monthly ?? []}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} fontSize={12} />
                <Bar dataKey="value" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="bg-bg border border-border-soft rounded-card p-6 flex gap-4">
          <span className="w-10 h-10 rounded-pill bg-success-bg flex items-center justify-center shrink-0">
            <TrendingUp size={18} color="#002214" />
          </span>
          <div>
            <h3 className="text-lg font-semibold text-text-primary mb-1">Insight</h3>
            <p className="text-base text-text-secondary leading-relaxed">
              Pengeluaran Anda bulan ini lebih rendah 5% dibanding bulan lalu. Pertahankan
              kebiasaan menabung yang konsisten!
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 pb-4">
          <Button icon={<Download size={16} />}>Unduh PDF</Button>
          <Button variant="secondary" icon={<FileSpreadsheet size={16} />}>
            Unduh Excel
          </Button>
        </div>
      </div>
    </MainLayout>
  )
}
