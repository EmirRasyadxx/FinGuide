import { useState } from 'react'
import { Search, ChevronDown } from 'lucide-react'
import TopAppBar from '../components/TopAppBar'

const faqs = [
  {
    q: 'Bagaimana cara menambahkan aset baru ke portofolio?',
    a: 'Buka halaman Portofolio, tekan tombol tambah (+) di kanan bawah, lalu isi detail aset seperti jenis, nama, jumlah unit, dan harga beli.',
  },
  {
    q: 'Apakah rekomendasi AI bisa diandalkan sepenuhnya?',
    a: 'Rekomendasi AI dihasilkan dari analisis data dan profil risiko Anda, namun bukan nasihat keuangan resmi. Selalu lakukan riset tambahan sebelum berinvestasi.',
  },
  {
    q: 'Bagaimana cara mengubah profil risiko saya?',
    a: 'Anda dapat mengisi ulang kuesioner profil risiko melalui halaman Hasil Profil Risiko dengan menekan tombol "Isi ulang pertanyaan".',
  },
]

export default function Help() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)
  const [query, setQuery] = useState('')

  const filtered = faqs.filter((f) => f.q.toLowerCase().includes(query.toLowerCase()))

  return (
    <div className="app-shell pb-12">
      <TopAppBar showBack />

      <div className="px-4 pt-6 flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-[32px] leading-tight font-bold tracking-tight text-text-primary">
            Bantuan
          </h1>
          <p className="text-base text-text-secondary">
            Temukan jawaban dan panduan untuk pengalaman terbaik Anda.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-surface shadow-card-sm rounded-pill px-4 py-3">
          <Search size={18} color="#75777F" />
          <input
            className="flex-1 outline-none text-base placeholder:text-text-muted bg-transparent"
            placeholder="Cari bantuan..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-semibold text-text-primary">FAQ Populer</h3>
          <div className="flex flex-col gap-2">
            {filtered.map((f, i) => (
              <div key={i} className="bg-surface shadow-card-sm rounded-card overflow-hidden">
                <button
                  onClick={() => setOpenIdx(openIdx === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-base font-semibold text-text-primary pr-4">{f.q}</span>
                  <ChevronDown
                    size={14}
                    color="#75777F"
                    className={`shrink-0 transition-transform ${openIdx === i ? 'rotate-180' : ''}`}
                  />
                </button>
                {openIdx === i && (
                  <p className="px-6 pb-6 text-sm text-text-secondary leading-relaxed">{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
