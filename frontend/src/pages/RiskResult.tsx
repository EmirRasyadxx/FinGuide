import { useNavigate, useLocation } from 'react-router-dom'
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts'
import { ShieldCheck } from 'lucide-react'
import Button from '../components/Button'
import { Card } from '../components/FormControls'

const allocation = [
  { name: 'Reksa Dana', value: 50, color: '#001B44' },
  { name: 'Saham', value: 30, color: '#002214' },
  { name: 'Deposito', value: 20, color: '#D8E2FF' },
]

export default function RiskResult() {
  const navigate = useNavigate()
  const location = useLocation()
  const riskProfile = (location.state as { riskProfile?: string })?.riskProfile ?? 'Moderat'

  return (
    <div className="app-shell pb-32 px-4 pt-8">
      <div className="flex flex-col items-center text-center gap-4 mb-8">
        <div className="w-32 h-32 rounded-full bg-accent-blue shadow-card-lg flex items-center justify-center">
          <ShieldCheck size={48} color="#001B44" />
        </div>
        <h1 className="text-[32px] leading-tight font-bold tracking-tight text-text-primary">
          Profil Risiko Anda
        </h1>
        <div className="px-4 py-2 bg-border-soft border border-border rounded-pill">
          <span className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
            {riskProfile}
          </span>
        </div>
        <p className="text-lg text-text-secondary leading-relaxed px-2">
          Berdasarkan jawaban Anda, kami merekomendasikan alokasi portofolio yang seimbang antara
          pertumbuhan dan keamanan modal.
        </p>
      </div>

      <Card className="p-6 flex flex-col items-center gap-8">
        <div className="relative w-60 h-60">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={allocation}
                dataKey="value"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={2}
              >
                {allocation.map((a, i) => (
                  <Cell key={i} fill={a.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold text-text-primary">100%</span>
            <span className="text-sm text-text-secondary">Alokasi</span>
          </div>
        </div>

        <div className="w-full flex flex-col gap-4">
          <h3 className="text-xl font-semibold text-text-primary border-b border-border-soft pb-2">
            Rincian Alokasi
          </h3>
          {allocation.map((a) => (
            <div key={a.name} className="flex items-center justify-between p-2 rounded-input">
              <div className="flex items-center gap-4">
                <span className="w-4 h-4 rounded-full" style={{ background: a.color }} />
                <span className="text-base font-semibold text-text-primary">{a.name}</span>
              </div>
              <span className="text-xl font-bold" style={{ color: a.color === '#D8E2FF' ? '#44474F' : a.color }}>
                {a.value}%
              </span>
            </div>
          ))}
        </div>
      </Card>

      <div className="fixed bottom-0 left-0 right-0 max-w-app mx-auto bg-surface border-t border-border-soft shadow-nav px-6 py-6 flex flex-col gap-4">
        <Button onClick={() => navigate('/home')}>Lihat Rekomendasi</Button>
        <Button variant="ghost" onClick={() => navigate('/risk-questionnaire')}>
          Isi ulang pertanyaan
        </Button>
      </div>
    </div>
  )
}
