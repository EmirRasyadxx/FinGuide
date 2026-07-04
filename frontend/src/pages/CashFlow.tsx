import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react'
import MainLayout from '../components/MainLayout'
import TopAppBar from '../components/TopAppBar'
import { Card, EmptyState, Spinner } from '../components/FormControls'
import Button from '../components/Button'
import { api } from '../api/client'
import { Transaction } from '../types'
import { formatRupiah } from './Home'

interface CashFlowSummary {
  income: number
  expense: number
  balance: number
}

export default function CashFlow() {
  const navigate = useNavigate()
  const [summary, setSummary] = useState<CashFlowSummary>({ income: 0, expense: 0, balance: 0 })
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      api.get<CashFlowSummary>('/cash-flow/summary'),
      api.get<Transaction[]>('/transactions'),
    ])
      .then(([s, t]) => {
        setSummary(s)
        setTransactions(t)
      })
      .finally(() => setLoading(false))
  }, [])

  return (
    <MainLayout>
      <TopAppBar showBrand showNotification />

      <div className="px-4 pt-4 flex flex-col gap-8">
        <div className="grid grid-cols-1 gap-3">
          <Card className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-pill bg-success-soft flex items-center justify-center">
                <ArrowDownLeft size={14} color="#009768" />
              </span>
              <span className="text-sm font-medium text-text-secondary">Total Pemasukan</span>
            </div>
            <span className="text-2xl font-semibold text-text-primary">
              {loading ? '···' : formatRupiah(summary.income)}
            </span>
          </Card>
          <Card className="p-6 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-pill bg-danger-soft flex items-center justify-center">
                <ArrowUpRight size={14} color="#BA1A1A" />
              </span>
              <span className="text-sm font-medium text-text-secondary">Total Pengeluaran</span>
            </div>
            <span className="text-2xl font-semibold text-text-primary">
              {loading ? '···' : formatRupiah(summary.expense)}
            </span>
          </Card>
          <Button pill onClick={() => navigate('/add-transaction')}>
            Lihat Rincian
          </Button>
        </div>

        <Card className="p-8 flex flex-col items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary">
            Sisa Saldo
          </span>
          <span className="text-4xl font-bold tracking-tight text-text-strong">
            {loading ? '···' : formatRupiah(summary.balance)}
          </span>
        </Card>

        <div>
          <h3 className="text-xl font-semibold text-text-primary mb-2">Transaksi Terbaru</h3>
          <Card className="p-6">
            {loading ? (
              <div className="flex justify-center py-6">
                <Spinner />
              </div>
            ) : transactions.length === 0 ? (
              <EmptyState title="Belum ada transaksi" />
            ) : (
              transactions.slice(0, 5).map((t, i) => (
                <div
                  key={t.id}
                  className={`flex items-center justify-between py-3 ${
                    i !== transactions.length - 1 ? 'border-b border-border-soft' : ''
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`w-12 h-12 rounded-pill flex items-center justify-center ${
                        t.kind === 'pembelian' ? 'bg-success-soft' : 'bg-danger-soft'
                      }`}
                    >
                      {t.kind === 'pembelian' ? (
                        <ArrowDownLeft size={18} color="#009768" />
                      ) : (
                        <ArrowUpRight size={18} color="#BA1A1A" />
                      )}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-base font-medium text-text-primary capitalize">
                        {t.kind}
                      </span>
                      <span className="text-sm text-text-secondary">{t.date}</span>
                    </div>
                  </div>
                  <span
                    className={`text-base font-medium ${
                      t.kind === 'pembelian' ? 'text-success' : 'text-danger'
                    }`}
                  >
                    {t.kind === 'pembelian' ? '+' : '-'} {formatRupiah(t.amount)}
                  </span>
                </div>
              ))
            )}
          </Card>
        </div>
      </div>

      <button
        onClick={() => navigate('/add-transaction')}
        className="fixed bottom-24 right-5 w-14 h-14 rounded-pill bg-navy shadow-button flex items-center justify-center z-20"
      >
        <Plus size={22} color="#FFFFFF" />
      </button>
    </MainLayout>
  )
}
