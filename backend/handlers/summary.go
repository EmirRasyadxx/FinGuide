package handlers

import (
	"net/http"

	"finguide-backend/db"

	"github.com/gin-gonic/gin"
)

// GET /portfolio/summary — total value + simple daily change based on asset gain/loss
func PortfolioSummary(c *gin.Context) {
	rows, err := db.DB.Query(`SELECT units, buy_price, current_price FROM assets`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	var total, cost float64
	for rows.Next() {
		var units, buy, current float64
		if err := rows.Scan(&units, &buy, &current); err != nil {
			continue
		}
		total += units * current
		cost += units * buy
	}

	changePct := 0.0
	if cost > 0 {
		changePct = ((total - cost) / cost) * 100
	}

	c.JSON(http.StatusOK, gin.H{
		"total_value": total,
		"change_pct":  round2(changePct),
	})
}

// GET /cash-flow/summary — income (pembelian sum) vs expense (penjualan sum) + balance from fund sources
func CashFlowSummary(c *gin.Context) {
	var income, expense, balance float64

	db.DB.QueryRow(`SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE kind = 'pembelian'`).Scan(&income)
	db.DB.QueryRow(`SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE kind = 'penjualan'`).Scan(&expense)
	db.DB.QueryRow(`SELECT COALESCE(SUM(balance), 0) FROM fund_sources`).Scan(&balance)

	c.JSON(http.StatusOK, gin.H{
		"income":  income,
		"expense": expense,
		"balance": balance,
	})
}

// GET /report/summary — net change + dummy monthly trend (last 5 months labeled)
func ReportSummary(c *gin.Context) {
	var income, expense float64
	db.DB.QueryRow(`SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE kind = 'pembelian'`).Scan(&income)
	db.DB.QueryRow(`SELECT COALESCE(SUM(amount), 0) FROM transactions WHERE kind = 'penjualan'`).Scan(&expense)

	net := income - expense
	changePct := 2.45 // dummy, matches Figma static copy

	months := []gin.H{
		{"month": "Jan", "value": 8500000},
		{"month": "Feb", "value": 9200000},
		{"month": "Mar", "value": 8900000},
		{"month": "Apr", "value": 10500000},
		{"month": "Mei", "value": net + 8000000},
	}

	c.JSON(http.StatusOK, gin.H{
		"net_change": net,
		"change_pct": changePct,
		"monthly":    months,
	})
}

func round2(v float64) float64 {
	return float64(int(v*100)) / 100
}
