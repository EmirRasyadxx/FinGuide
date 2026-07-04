import { useNavigate } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import Button from '../components/Button'

export default function RegisterSuccess() {
  const navigate = useNavigate()
  return (
    <div className="app-shell flex items-center justify-center px-4">
      <div className="w-full bg-surface rounded-card shadow-card-lg py-12 px-8 flex flex-col items-center text-center gap-8">
        <div className="w-24 h-24 rounded-full bg-navy/10 flex items-center justify-center">
          <div className="w-24 h-24 rounded-full bg-navy/10 flex items-center justify-center">
            <CheckCircle2 size={56} color="#001B44" strokeWidth={1.5} />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-navy">Berhasil Daftar!</h1>
          <p className="text-lg text-text-secondary leading-relaxed">
            Akun Anda sudah aktif. Yuk isi profil risiko agar rekomendasi investasi lebih sesuai
            dengan tujuan finansial Anda.
          </p>
        </div>
        <div className="w-12 h-0.5 bg-navy/10 rounded-pill" />
        <Button onClick={() => navigate('/risk-questionnaire')}>Mulai Profil Risiko</Button>
      </div>
    </div>
  )
}
