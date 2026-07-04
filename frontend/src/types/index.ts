export interface User {
  id: number
  full_name: string
  email: string
}

export interface Asset {
  id: number
  type: string // "Reksa Dana", "Saham", "Emas", etc.
  name: string
  units: number
  buy_price: number
  purchase_date: string
  fund_source_id: number
  notes: string
  current_price: number
  created_at: string
}

export interface Transaction {
  id: number
  kind: 'pembelian' | 'penjualan'
  amount: number
  fund_source_id: number
  date: string
  notes: string
  created_at: string
}

export interface FundSource {
  id: number
  name: string
  type: 'bank' | 'ewallet'
  balance: number
}

export interface Goal {
  id: number
  name: string
  icon: string
  target_amount: number
  current_amount: number
  created_at: string
}

export interface Recommendation {
  id: number
  category: string
  title: string
  risk_level: 'Rendah' | 'Sedang' | 'Tinggi'
  summary: string
  reasoning: string
  pros: string[]
  cons: string[]
}

export interface Notification {
  id: number
  title: string
  body: string
  time: string
  read: boolean
  type: 'goal' | 'bill' | 'transaction' | 'report'
}

export interface RiskAnswer {
  question_index: number
  option_index: number
}
