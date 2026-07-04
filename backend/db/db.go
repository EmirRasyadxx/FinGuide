package db

import (
	"database/sql"
	"log"

	_ "modernc.org/sqlite"
)

var DB *sql.DB

func Init(path string) {
	var err error
	DB, err = sql.Open("sqlite", path)
	if err != nil {
		log.Fatal(err)
	}

	schema := `
	CREATE TABLE IF NOT EXISTS users (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		full_name TEXT NOT NULL,
		email TEXT UNIQUE NOT NULL,
		password TEXT NOT NULL
	);

	CREATE TABLE IF NOT EXISTS fund_sources (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		name TEXT NOT NULL,
		type TEXT NOT NULL,
		balance REAL NOT NULL DEFAULT 0
	);

	CREATE TABLE IF NOT EXISTS assets (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		type TEXT NOT NULL,
		name TEXT NOT NULL,
		units REAL NOT NULL,
		buy_price REAL NOT NULL,
		current_price REAL NOT NULL,
		purchase_date TEXT NOT NULL,
		fund_source_id INTEGER,
		notes TEXT,
		created_at TEXT DEFAULT (datetime('now'))
	);

	CREATE TABLE IF NOT EXISTS transactions (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		kind TEXT NOT NULL,
		amount REAL NOT NULL,
		fund_source_id INTEGER,
		date TEXT NOT NULL,
		notes TEXT,
		created_at TEXT DEFAULT (datetime('now'))
	);

	CREATE TABLE IF NOT EXISTS goals (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		name TEXT NOT NULL,
		icon TEXT NOT NULL,
		target_amount REAL NOT NULL,
		current_amount REAL NOT NULL DEFAULT 0,
		created_at TEXT DEFAULT (datetime('now'))
	);

	CREATE TABLE IF NOT EXISTS notifications (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		title TEXT NOT NULL,
		body TEXT NOT NULL,
		time TEXT NOT NULL,
		read INTEGER NOT NULL DEFAULT 0,
		type TEXT NOT NULL
	);
	`
	if _, err := DB.Exec(schema); err != nil {
		log.Fatal(err)
	}

	seed()
}

func seed() {
	var count int
	DB.QueryRow(`SELECT COUNT(*) FROM fund_sources`).Scan(&count)
	if count > 0 {
		return // already seeded
	}

	DB.Exec(`INSERT INTO fund_sources (name, type, balance) VALUES
		('Bank BCA', 'bank', 5000000),
		('GoPay', 'ewallet', 250000)`)

	DB.Exec(`INSERT INTO assets (type, name, units, buy_price, current_price, purchase_date, fund_source_id, notes) VALUES
		('Reksa Dana', 'BCA Dana Likuid', 5, 1000000, 1029000, '2025-03-01', 1, 'Dana darurat'),
		('Saham', 'ANTM', 15, 260000, 275000, '2025-04-12', 1, ''),
		('Saham', 'ADRO', 30, 220000, 224000, '2025-05-20', 2, '')`)

	DB.Exec(`INSERT INTO transactions (kind, amount, fund_source_id, date, notes) VALUES
		('pembelian', 12969272, 1, '2026-06-01', 'Top up rutin bulanan'),
		('penjualan', 500000, 2, '2026-06-15', 'Rebalancing portofolio')`)

	DB.Exec(`INSERT INTO goals (name, icon, target_amount, current_amount) VALUES
		('Dana Darurat', 'emergency', 10000000, 13295000),
		('DP Rumah', 'home', 250000000, 13295000),
		('Liburan Jepang', 'travel', 30000000, 13295000)`)

	DB.Exec(`INSERT INTO notifications (title, body, time, read, type) VALUES
		('Target Hampir Tercapai!', 'Sedikit lagi Anda akan mencapai target dana darurat bulan ini. Lanjutkan menabung!', '2 jam lalu', 0, 'goal'),
		('Pengingat Pembayaran', 'Tagihan kartu kredit Anda jatuh tempo dalam 3 hari. Segera lakukan pembayaran untuk menghindari denda.', '5 jam lalu', 0, 'bill'),
		('Transaksi Berhasil', 'Transfer sebesar Rp 1.500.000 ke Rekening Tabungan berhasil diproses.', '1 hari lalu', 1, 'transaction'),
		('Laporan Mingguan Tersedia', 'Lihat ringkasan pengeluaran dan pemasukan Anda minggu ini.', '2 hari lalu', 1, 'report')`)
}
