package models

type User struct {
	ID       int64  `json:"id"`
	FullName string `json:"full_name"`
	Email    string `json:"email"`
	Password string `json:"-"`
}

type FundSource struct {
	ID      int64   `json:"id"`
	Name    string  `json:"name"`
	Type    string  `json:"type"` // "bank" | "ewallet"
	Balance float64 `json:"balance"`
}

type Asset struct {
	ID            int64   `json:"id"`
	Type          string  `json:"type"`
	Name          string  `json:"name"`
	Units         float64 `json:"units"`
	BuyPrice      float64 `json:"buy_price"`
	CurrentPrice  float64 `json:"current_price"`
	PurchaseDate  string  `json:"purchase_date"`
	FundSourceID  *int64  `json:"fund_source_id"`
	Notes         string  `json:"notes"`
	CreatedAt     string  `json:"created_at"`
}

type Transaction struct {
	ID           int64   `json:"id"`
	Kind         string  `json:"kind"` // "pembelian" | "penjualan"
	Amount       float64 `json:"amount"`
	FundSourceID *int64  `json:"fund_source_id"`
	Date         string  `json:"date"`
	Notes        string  `json:"notes"`
	CreatedAt    string  `json:"created_at"`
}

type Goal struct {
	ID            int64   `json:"id"`
	Name          string  `json:"name"`
	Icon          string  `json:"icon"`
	TargetAmount  float64 `json:"target_amount"`
	CurrentAmount float64 `json:"current_amount"`
	CreatedAt     string  `json:"created_at"`
}

type Recommendation struct {
	ID        int64    `json:"id"`
	Category  string   `json:"category"`
	Title     string   `json:"title"`
	RiskLevel string   `json:"risk_level"`
	Summary   string   `json:"summary"`
	Reasoning string   `json:"reasoning"`
	Pros      []string `json:"pros"`
	Cons      []string `json:"cons"`
}

type Notification struct {
	ID    int64  `json:"id"`
	Title string `json:"title"`
	Body  string `json:"body"`
	Time  string `json:"time"`
	Read  bool   `json:"read"`
	Type  string `json:"type"`
}
