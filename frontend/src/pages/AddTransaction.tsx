import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft } from 'lucide-react'
import { Select, TextArea } from '../components/FormControls'
import { ToggleSwitch } from '../components/Selectable'
import Button from '../components/Button'
import { api } from '../api/client'
import { FundSource } from '../types'

export default function AddTransaction() {
  const navigate = useNavigate()
  const [kind, setKind] = useState<'pembelian' | 'penjualan'>('pembelian')
  const [amount, setAmount] = useState('')
  const [fundSourceId, setFundSourceId] = useState('')
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10))
  const [notes, setNotes] = useState('')
  const [fundSources, setFundSources] = useState<FundSource[]>([])
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    api.get<FundSource[]>('/fund-sources').then(setFundSources)
  }, [])

  const handleSubmit = async () => {
    setSaving(true)
    try {
      await api.post('/transactions', {
        kind,
        amount: Number(amount.replace(/\D/g, '')),
        fund_source_id: Number(fundSourceId) || null,
        date,
        notes,
      })
      navigate('/cash-flow')
    } finally {
      setSaving(false)
    }
  }

  const tone = kind === 'pembelian' ? '#009768' : '#44474F'

  return (
    <div className="app-shell pb-32">
      <header className="flex items-center gap-4 px-4 py-4 sticky top-0 z-10 bg-bg/90 backdrop-blur-sm">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-pill">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-semibold text-text-primary">Tambah transaksi</h1>
      </header>

      <div className="px-5 pt-2 flex flex-col gap-8">
        <ToggleSwitch
          value={kind}
          onChange={(v) => setKind(v as 'pembelian' | 'penjualan')}
          options={[
            { label: 'Pembelian', value: 'pembelian', color: '#009768' },
            { label: 'Penjualan', value: 'penjualan', color: '#44474F' },
          ]}
        />

        <div className="flex items-center justify-center gap-1">
          <span className="text-3xl font-semibold" style={{ color: tone }}>
            Rp
          </span>
          <input
            className="text-4xl font-bold tracking-tight text-center w-full outline-none bg-transparent placeholder:text-border"
            style={{ color: '#191C1E' }}
            placeholder="0"
            inputMode="numeric"
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/\D/g, ''))}
          />
        </div>

        <div className="bg-surface border border-input rounded-3xl shadow-card-sm p-6 flex flex-col gap-6">
          <Select
            label="Sumber Dana"
            placeholder="Pilih Dompet / Rekening"
            value={fundSourceId}
            onChange={(e) => setFundSourceId(e.target.value)}
          >
            {fundSources.map((fs) => (
              <option key={fs.id} value={fs.id}>
                {fs.name}
              </option>
            ))}
          </Select>
          <div className="flex flex-col gap-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-text-secondary">
              Tanggal
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-12 bg-input border border-border/50 rounded-input px-4 text-base outline-none"
            />
          </div>
          <TextArea
            label="Catatan (Opsional)"
            placeholder="Tuliskan detail transaksi..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-app mx-auto bg-bg/90 backdrop-blur-sm px-5 py-6">
        <Button onClick={handleSubmit} loading={saving} disabled={!amount}>
          Simpan
        </Button>
      </div>
    </div>
  )
}
