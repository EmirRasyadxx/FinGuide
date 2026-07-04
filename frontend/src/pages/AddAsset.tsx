import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import TopAppBar from '../components/TopAppBar'
import Input from '../components/Input'
import { Select, TextArea } from '../components/FormControls'
import Button from '../components/Button'
import { api } from '../api/client'
import { FundSource } from '../types'

const assetTypes = ['Saham', 'Reksa Dana', 'Obligasi', 'Emas', 'Kripto', 'Deposito']

export default function AddAsset() {
  const navigate = useNavigate()
  const [fundSources, setFundSources] = useState<FundSource[]>([])
  const [form, setForm] = useState({
    type: '',
    name: '',
    units: '',
    buy_price: '',
    purchase_date: '',
    fund_source_id: '',
    notes: '',
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get<FundSource[]>('/fund-sources').then(setFundSources)
  }, [])

  const update = (key: string, value: string) => setForm((f) => ({ ...f, [key]: value }))

  const handleSubmit = async () => {
    setError('')
    if (!form.type || !form.name || !form.units || !form.buy_price) {
      setError('Lengkapi semua field wajib.')
      return
    }
    setSaving(true)
    try {
      await api.post('/assets', {
        type: form.type,
        name: form.name,
        units: Number(form.units),
        buy_price: Number(form.buy_price),
        purchase_date: form.purchase_date || new Date().toISOString().slice(0, 10),
        fund_source_id: Number(form.fund_source_id) || null,
        notes: form.notes,
      })
      navigate('/portfolio')
    } catch {
      setError('Gagal menyimpan aset.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="app-shell pb-32">
      <TopAppBar title="Tambah Aset" showBack />

      <div className="px-5 pt-8 flex flex-col gap-6">
        <div className="bg-surface rounded-card shadow-card-sm p-6 flex flex-col gap-6">
          <h2 className="text-lg font-semibold text-text-primary">Informasi Dasar</h2>
          <Select
            label="Jenis Aset"
            placeholder="Pilih kategori aset..."
            value={form.type}
            onChange={(e) => update('type', e.target.value)}
          >
            {assetTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
          <Input
            label="Nama Aset"
            placeholder="Contoh: BBCA, Reksadana Pasar Uang"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
          />
        </div>

        <div className="bg-surface rounded-card shadow-card-sm p-6 flex flex-col gap-6">
          <h2 className="text-lg font-semibold text-text-primary">Rincian Nilai</h2>
          <Input
            label="Jumlah Unit"
            type="number"
            placeholder="0"
            value={form.units}
            onChange={(e) => update('units', e.target.value)}
          />
          <Input
            label="Harga Beli per Unit (IDR)"
            type="number"
            prefix="Rp"
            placeholder="0"
            value={form.buy_price}
            onChange={(e) => update('buy_price', e.target.value)}
          />
        </div>

        <div className="bg-surface rounded-card shadow-card-sm p-6 flex flex-col gap-6">
          <h2 className="text-lg font-semibold text-text-primary">Detail Transaksi</h2>
          <Input
            label="Tanggal Pembelian"
            type="date"
            value={form.purchase_date}
            onChange={(e) => update('purchase_date', e.target.value)}
          />
          <Select
            label="Sumber Dana"
            placeholder="Pilih sumber dana..."
            value={form.fund_source_id}
            onChange={(e) => update('fund_source_id', e.target.value)}
          >
            {fundSources.map((fs) => (
              <option key={fs.id} value={fs.id}>
                {fs.name}
              </option>
            ))}
          </Select>
          <TextArea
            label="Catatan"
            placeholder="Tambahkan detail transaksi atau alasan pembelian..."
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
          />
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}
      </div>

      <div className="fixed bottom-0 left-0 right-0 max-w-app mx-auto bg-surface border-t border-border-soft shadow-nav px-4 py-4">
        <Button onClick={handleSubmit} loading={saving}>
          Simpan Aset
        </Button>
      </div>
    </div>
  )
}
