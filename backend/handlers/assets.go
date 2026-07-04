package handlers

import (
	"net/http"
	"time"

	"finguide-backend/db"
	"finguide-backend/models"

	"github.com/gin-gonic/gin"
)

func ListAssets(c *gin.Context) {
	rows, err := db.DB.Query(`SELECT id, type, name, units, buy_price, current_price, purchase_date, fund_source_id, notes, created_at FROM assets ORDER BY created_at DESC`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	assets := []models.Asset{}
	for rows.Next() {
		var a models.Asset
		if err := rows.Scan(&a.ID, &a.Type, &a.Name, &a.Units, &a.BuyPrice, &a.CurrentPrice, &a.PurchaseDate, &a.FundSourceID, &a.Notes, &a.CreatedAt); err != nil {
			continue
		}
		assets = append(assets, a)
	}
	c.JSON(http.StatusOK, assets)
}

type createAssetReq struct {
	Type         string  `json:"type" binding:"required"`
	Name         string  `json:"name" binding:"required"`
	Units        float64 `json:"units" binding:"required"`
	BuyPrice     float64 `json:"buy_price" binding:"required"`
	PurchaseDate string  `json:"purchase_date"`
	FundSourceID *int64  `json:"fund_source_id"`
	Notes        string  `json:"notes"`
}

func CreateAsset(c *gin.Context) {
	var req createAssetReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	if req.PurchaseDate == "" {
		req.PurchaseDate = time.Now().Format("2006-01-02")
	}

	res, err := db.DB.Exec(
		`INSERT INTO assets (type, name, units, buy_price, current_price, purchase_date, fund_source_id, notes)
		 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
		req.Type, req.Name, req.Units, req.BuyPrice, req.BuyPrice, req.PurchaseDate, req.FundSourceID, req.Notes,
	)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	id, _ := res.LastInsertId()
	c.JSON(http.StatusCreated, gin.H{"id": id})
}

func DeleteAsset(c *gin.Context) {
	id := c.Param("id")
	if _, err := db.DB.Exec(`DELETE FROM assets WHERE id = ?`, id); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.Status(http.StatusNoContent)
}
