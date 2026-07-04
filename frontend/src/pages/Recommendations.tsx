import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MainLayout from '../components/MainLayout'
import TopAppBar from '../components/TopAppBar'
import { Badge, EmptyState, Spinner } from '../components/FormControls'
import { api } from '../api/client'
import { Recommendation } from '../types'

const riskTone: Record<string, 'success' | 'danger' | 'neutral'> = {
  Rendah: 'success',
  Sedang: 'neutral',
  Tinggi: 'danger',
}

export default function Recommendations() {
  const navigate = useNavigate()
  const [recs, setRecs] = useState<Recommendation[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api
      .get<Recommendation[]>('/recommendations')
      .then(setRecs)
      .finally(() => setLoading(false))
  }, [])

  return (
    <MainLayout>
      <TopAppBar showBrand showNotification />

      <div className="px-4 pt-8 flex flex-col gap-2 mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary">
          Rekomendasi untuk Anda
        </h1>
        <p className="text-lg text-text-secondary">
          Pilihan aset yang disesuaikan dengan profil risiko dan tujuan finansial Anda.
        </p>
      </div>

      <div className="px-4 flex flex-col gap-4 pb-4">
        {loading ? (
          <div className="flex justify-center py-10">
            <Spinner />
          </div>
        ) : recs.length === 0 ? (
          <EmptyState title="Belum ada rekomendasi" description="Selesaikan profil risiko untuk mendapatkan rekomendasi." />
        ) : (
          recs.map((r) => (
            <div key={r.id} className="bg-surface rounded-card shadow-card p-6 flex flex-col gap-4">
              <div className="flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
                    {r.category}
                  </span>
                  <span className="text-2xl font-semibold text-text-primary">{r.title}</span>
                </div>
                <Badge tone={riskTone[r.risk_level]}>Risiko {r.risk_level}</Badge>
              </div>
              <p className="text-base text-text-secondary leading-relaxed">{r.summary}</p>
              <div className="border-t border-border-soft pt-4 flex gap-4">
                <button
                  onClick={() => navigate(`/recommendations/${r.id}`)}
                  className="flex-1 h-11 rounded-pill bg-black text-white text-xs font-semibold uppercase tracking-wide"
                >
                  Detail
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </MainLayout>
  )
}
