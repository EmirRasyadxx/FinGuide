package handlers

import (
	"net/http"

	"finguide-backend/db"
	"finguide-backend/models"

	"github.com/gin-gonic/gin"
)

func ListFundSources(c *gin.Context) {
	rows, err := db.DB.Query(`SELECT id, name, type, balance FROM fund_sources ORDER BY id ASC`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	sources := []models.FundSource{}
	for rows.Next() {
		var f models.FundSource
		if err := rows.Scan(&f.ID, &f.Name, &f.Type, &f.Balance); err != nil {
			continue
		}
		sources = append(sources, f)
	}
	c.JSON(http.StatusOK, sources)
}

type createFundSourceReq struct {
	Name    string  `json:"name" binding:"required"`
	Type    string  `json:"type" binding:"required"`
	Balance float64 `json:"balance"`
}

func CreateFundSource(c *gin.Context) {
	var req createFundSourceReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	res, err := db.DB.Exec(
		`INSERT INTO fund_sources (name, type, balance) VALUES (?, ?, ?)`,
		req.Name, req.Type, req.Balance,
	)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	id, _ := res.LastInsertId()
	c.JSON(http.StatusCreated, gin.H{"id": id})
}

func UpdateFundSource(c *gin.Context) {
	id := c.Param("id")
	var req createFundSourceReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	if _, err := db.DB.Exec(
		`UPDATE fund_sources SET name = ?, type = ?, balance = ? WHERE id = ?`,
		req.Name, req.Type, req.Balance, id,
	); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.Status(http.StatusOK)
}

func DeleteFundSource(c *gin.Context) {
	id := c.Param("id")
	if _, err := db.DB.Exec(`DELETE FROM fund_sources WHERE id = ?`, id); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.Status(http.StatusNoContent)
}
