import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Sparkles, CheckCircle2, AlertTriangle, Info } from 'lucide-react'
import TopAppBar from '../components/TopAppBar'
import { Badge, Spinner } from '../components/FormControls'
import Button from '../components/Button'
import { api } from '../api/client'
import { Recommendation } from '../types'

export default function RecommendationDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [rec, setRec] = useState<Recommendation | null>(null)

  useEffect(() => {
    api.get<Recommendation>(`/recommendations/${id}`).then(setRec)
  }, [id])

  if (!rec) {
    return (
      <div className="app-shell flex items-center justify-center">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="app-shell pb-24">
      <TopAppBar title={rec.title} showBack />

      <div className="px-4 pt-8 flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-text-primary">{rec.title}</h1>
              <p className="text-lg text-text-secondary">{rec.category}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Badge tone="neutral">{rec.category}</Badge>
            <Badge tone="neutral">Finansial</Badge>
          </div>
        </div>

        <div className="bg-surface rounded-card shadow-card p-6 flex gap-4">
          <span className="w-14 h-14 rounded-pill bg-accent-blue flex items-center justify-center shrink-0">
            <Sparkles size={17} color="#001A42" />
          </span>
          <div>
            <h3 className="text-xl font-semibold text-text-primary mb-1">Analisis AI</h3>
            <p className="text-base text-text-secondary leading-relaxed">{rec.reasoning}</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="bg-surface border border-input rounded-card shadow-card-sm p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={20} color="#009768" />
              <h3 className="text-xl font-semibold text-success">Potensi Keuntungan</h3>
            </div>
            <ul className="flex flex-col gap-2">
              {rec.pros.map((p, i) => (
                <li key={i} className="flex gap-2 text-sm text-text-secondary">
                  <CheckCircle2 size={16} color="#009768" className="shrink-0 mt-0.5" />
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-surface border border-input rounded-card shadow-card-sm p-6 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <AlertTriangle size={20} color="#BA1A1A" />
              <h3 className="text-xl font-semibold text-danger">Potensi Risiko</h3>
            </div>
            <ul className="flex flex-col gap-2">
              {rec.cons.map((c, i) => (
                <li key={i} className="flex gap-2 text-sm text-text-secondary">
                  <AlertTriangle size={16} color="#BA1A1A" className="shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-border-soft border border-border rounded-card p-4 flex gap-2">
          <Info size={16} color="#44474F" className="shrink-0 mt-0.5" />
          <p className="text-sm text-text-secondary leading-relaxed">
            Rekomendasi ini dihasilkan oleh sistem AI berdasarkan data historis dan profil risiko
            Anda, bukan merupakan nasihat keuangan resmi. Selalu lakukan riset mandiri sebelum
            mengambil keputusan investasi.
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-app mx-auto bg-surface border-t border-border-soft shadow-nav px-4 py-4 flex gap-4">
        <Button variant="secondary" onClick={() => navigate(-1)}>
          Tidak Relevan
        </Button>
        <Button onClick={() => navigate('/add-asset')}>Investasi</Button>
      </div>
    </div>
  )
}
