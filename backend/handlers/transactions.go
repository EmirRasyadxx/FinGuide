package handlers

import (
	"net/http"
	"time"

	"finguide-backend/db"
	"finguide-backend/models"

	"github.com/gin-gonic/gin"
)

func ListTransactions(c *gin.Context) {
	rows, err := db.DB.Query(`SELECT id, kind, amount, fund_source_id, date, notes, created_at FROM transactions ORDER BY created_at DESC`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	txs := []models.Transaction{}
	for rows.Next() {
		var t models.Transaction
		if err := rows.Scan(&t.ID, &t.Kind, &t.Amount, &t.FundSourceID, &t.Date, &t.Notes, &t.CreatedAt); err != nil {
			continue
		}
		txs = append(txs, t)
	}
	c.JSON(http.StatusOK, txs)
}

type createTxReq struct {
	Kind         string  `json:"kind" binding:"required"`
	Amount       float64 `json:"amount" binding:"required"`
	FundSourceID *int64  `json:"fund_source_id"`
	Date         string  `json:"date"`
	Notes        string  `json:"notes"`
}

func CreateTransaction(c *gin.Context) {
	var req createTxReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	if req.Date == "" {
		req.Date = time.Now().Format("2006-01-02")
	}

	res, err := db.DB.Exec(
		`INSERT INTO transactions (kind, amount, fund_source_id, date, notes) VALUES (?, ?, ?, ?, ?)`,
		req.Kind, req.Amount, req.FundSourceID, req.Date, req.Notes,
	)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	id, _ := res.LastInsertId()
	c.JSON(http.StatusCreated, gin.H{"id": id})
}
