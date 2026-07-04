# FinGuide

Implementasi full-stack dari desain Figma FinGuide — aplikasi manajemen portofolio &
perencanaan finansial personal.

## Struktur Proyek

```
finguide/
├── frontend/     React + TypeScript + Tailwind CSS + Recharts
└── backend/      Golang + Gin + SQLite
```

## Tech Stack

**Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + Recharts + React Router + lucide-react
Dipilih karena kompleksitas state (multi-step questionnaire, toggle, filter, CRUD) dan
kebutuhan reusable component yang match desain Figma secara presisi (warna, radius, shadow).

**Backend**: Golang + Gin + SQLite (modernc.org/sqlite, pure Go tanpa cgo)
REST API ringan dengan skema database sederhana, cocok untuk scope aplikasi ini.

**Catatan scope (sesuai kesepakatan)**:
- Auth: mock/dummy (tanpa JWT, session disimpan di localStorage) — bukan untuk production.
- Chart: menggunakan Recharts.
- Rekomendasi AI & Simulasi Investasi: menggunakan data dummy / kalkulasi compound interest sederhana di sisi frontend (bukan model AI sungguhan).

## Cara Menjalankan

### Backend

```bash
cd backend
go mod tidy   # download dependencies (butuh koneksi internet ke proxy.golang.org)
go run main.go
```

Server berjalan di `http://localhost:8080`. Database SQLite (`finguide.db`) dibuat otomatis
beserta seed data saat pertama kali dijalankan.

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Buka `http://localhost:5173`. Vite dev server sudah dikonfigurasi proxy `/api` ke backend
di port 8080 (lihat `vite.config.ts`).

## Alur Penggunaan

1. `/` → Splash → redirect ke `/login`
2. Daftar akun baru di `/register` → `/register-success` → isi kuesioner profil risiko (8
   pertanyaan) → hasil alokasi portofolio
3. Masuk ke aplikasi utama: Home, Portofolio, Cash Flow, Target Finansial, Laporan, Profil
4. Tambah aset/transaksi dari Home atau tombol (+) di Portofolio/Cash Flow
5. Kelola sumber dana (bank/e-wallet) dari halaman Profil

## Endpoint API

| Method | Path | Keterangan |
|---|---|---|
| POST | /api/auth/register | Daftar akun |
| POST | /api/auth/login | Login |
| POST | /api/risk-profile | Submit jawaban kuesioner risiko |
| GET/POST | /api/assets | List / tambah aset |
| DELETE | /api/assets/:id | Hapus aset |
| GET/POST | /api/transactions | List / tambah transaksi |
| GET/POST/PUT/DELETE | /api/fund-sources | CRUD sumber dana |
| GET/POST/DELETE | /api/goals | CRUD target finansial |
| GET | /api/notifications | List notifikasi |
| PUT | /api/notifications/:id/read | Tandai sudah dibaca |
| GET | /api/recommendations | List rekomendasi AI (dummy) |
| GET | /api/recommendations/:id | Detail rekomendasi |
| GET | /api/portfolio/summary | Ringkasan nilai portofolio |
| GET | /api/cash-flow/summary | Ringkasan pemasukan/pengeluaran |
| GET | /api/report/summary | Ringkasan laporan bulanan |

## TODO / Pengembangan Selanjutnya

- Ganti mock auth dengan JWT + hashing password (bcrypt) untuk production.
- Ganti data harga aset (`current_price`) dengan integrasi data pasar real-time.
- Ganti rekomendasi & simulasi dummy dengan model/logic yang sesungguhnya.
- Tambah pagination untuk list transaksi/notifikasi jika data besar.
