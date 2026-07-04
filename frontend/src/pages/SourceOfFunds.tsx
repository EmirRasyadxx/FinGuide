import { useEffect, useState } from 'react'
import { Landmark, Wallet, Pencil, Trash2, Plus } from 'lucide-react'
import TopAppBar from '../components/TopAppBar'
import Button from '../components/Button'
import { api } from '../api/client'
import { FundSource } from '../types'
import { formatRupiah } from './Home'
import { EmptyState, Spinner } from '../components/FormControls'

export default function SourceOfFunds() {
  const [sources, setSources] = useState<FundSource[]>([])
  const [loading, setLoading] = useState(true)

  const load = () => {
    setLoading(true)
    api
      .get<FundSource[]>('/fund-sources')
      .then(setSources)
      .finally(() => setLoading(false))
  }

  useEffect(load, [])

  const handleDelete = async (id: number) => {
    await api.delete(`/fund-sources/${id}`)
    load()
  }

  return (
    <div className="app-shell pb-32">
      <TopAppBar title="FinGuide" showBack />

      <div className="px-5 pt-8 flex flex-col gap-2 mb-6">
        <h1 className="text-2xl font-semibold text-navy">Kelola Sumber Dana</h1>
        <p className="text-base text-text-secondary">Atur rekening bank dan e-wallet Anda di sini.</p>
      </div>

      <div className="px-5 flex flex-col gap-4">
        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : sources.length === 0 ? (
          <EmptyState
            icon={<Landmark size={24} />}
            title="Belum ada sumber dana"
            description="Tambahkan rekening bank atau e-wallet untuk mulai bertransaksi."
          />
        ) : (
          sources.map((s) => (
            <div key={s.id} className="bg-surface rounded-card shadow-card p-6 flex justify-between items-start">
              <div className="flex items-center gap-4">
                <span
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ background: s.type === 'bank' ? '#D8E2FF' : '#6FFBBE' }}
                >
                  {s.type === 'bank' ? (
                    <Landmark size={20} color="#001B44" />
                  ) : (
                    <Wallet size={18} color="#002113" />
                  )}
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-xl font-semibold text-text-primary">{s.name}</span>
                  <span className="text-3xl font-bold tracking-tight text-navy">
                    {formatRupiah(s.balance)}
                  </span>
                </div>
              </div>
              <div className="flex gap-1">
                <button className="w-8 h-8 flex items-center justify-center rounded-pill hover:bg-input">
                  <Pencil size={15} color="#44474F" />
                </button>
                <button
                  onClick={() => handleDelete(s.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-pill hover:bg-danger-soft"
                >
                  <Trash2 size={15} color="#BA1A1A" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-app mx-auto bg-surface/80 backdrop-blur-sm border-t border-border-soft px-5 py-6">
        <Button icon={<Plus size={16} />}>Tambah Sumber Dana</Button>
      </div>
    </div>
  )
}
