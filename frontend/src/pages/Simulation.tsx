import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AreaChart, Area, ResponsiveContainer } from 'recharts'
import TopAppBar from '../components/TopAppBar'
import Input from '../components/Input'
import { Select } from '../components/FormControls'
import Button from '../components/Button'
import { formatRupiah } from './Home'

const durations = [1, 3, 5, 10, 15, 20]
const riskProfiles = [
  { label: 'Konservatif (Aman)', rate: 0.06 },
  { label: 'Moderat (Sedang)', rate: 0.1 },
  { label: 'Agresif (Tinggi)', rate: 0.16 },
]

export default function Simulation() {
  const navigate = useNavigate()
  const [initial, setInitial] = useState('')
  const [monthly, setMonthly] = useState('')
  const [duration, setDuration] = useState('5')
  const [riskIdx, setRiskIdx] = useState('1')
  const [result, setResult] = useState<{ total: number; chart: { v: number }[] } | null>(null)

  const runSimulation = () => {
    const p0 = Number(initial) || 0
    const m = Number(monthly) || 0
    const years = Number(duration)
    const rate = riskProfiles[Number(riskIdx)].rate
    const monthlyRate = rate / 12
    const months = years * 12

    let value = p0
    const points: { v: number }[] = []
    for (let i = 0; i <= months; i++) {
      if (i > 0) value = value * (1 + monthlyRate) + m
      if (i % Math.max(1, Math.floor(months / 20)) === 0) points.push({ v: Math.round(value) })
    }
    setResult({ total: Math.round(value), chart: points })
  }

  if (result) {
    return (
      <div className="app-shell pb-24">
        <TopAppBar title="Hasil Simulasi" showBack />
        <div className="px-5 pt-8 flex flex-col gap-6">
          <div className="bg-surface rounded-card shadow-card-lg p-8 flex flex-col items-center gap-2 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/20 to-transparent" />
            <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary relative z-10">
              Estimasi Nilai Akhir
            </span>
            <span className="text-4xl font-bold tracking-tight text-navy relative z-10">
              {formatRupiah(result.total)}
            </span>
            <span className="text-sm text-text-muted relative z-10">
              setelah {duration} tahun
            </span>
          </div>

          <div className="bg-surface rounded-card shadow-card-sm p-6 flex flex-col gap-4">
            <h3 className="text-xl font-semibold text-text-primary">Proyeksi Pertumbuhan</h3>
            <div className="h-48 bg-bg border border-border-soft/50 rounded-input">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={result.chart}>
                  <Area type="monotone" dataKey="v" stroke="#009768" fill="#4EDEA3" fillOpacity={0.3} strokeWidth={3} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <Button onClick={() => setResult(null)}>Kembali</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-shell pb-24">
      <TopAppBar title="FinGuide" showBack />
      <div className="px-5 pt-8 flex flex-col gap-2 text-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-text-primary">Simulasi Investasi</h1>
        <p className="text-base text-text-secondary">
          Perkirakan pertumbuhan dana investasi Anda di masa depan.
        </p>
      </div>

      <div className="px-5">
        <div className="bg-surface rounded-card shadow-card-sm p-6 flex flex-col gap-6">
          <Input
            label="Nominal Awal"
            type="number"
            prefix="Rp"
            value={initial}
            onChange={(e) => setInitial(e.target.value)}
          />
          <Input
            label="Investasi Bulanan"
            type="number"
            prefix="Rp"
            value={monthly}
            onChange={(e) => setMonthly(e.target.value)}
          />
          <Select label="Durasi (Tahun)" value={duration} onChange={(e) => setDuration(e.target.value)}>
            {durations.map((d) => (
              <option key={d} value={d}>
                {d} Tahun
              </option>
            ))}
          </Select>
          <Select label="Profil Risiko" value={riskIdx} onChange={(e) => setRiskIdx(e.target.value)}>
            {riskProfiles.map((r, i) => (
              <option key={i} value={i}>
                {r.label}
              </option>
            ))}
          </Select>
          <Button onClick={runSimulation} disabled={!initial && !monthly}>
            Jalankan Simulasi
          </Button>
        </div>
      </div>
    </div>
  )
}
