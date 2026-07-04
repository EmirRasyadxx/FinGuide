package handlers

import (
	"net/http"

	"finguide-backend/db"
	"finguide-backend/models"

	"github.com/gin-gonic/gin"
)

func ListGoals(c *gin.Context) {
	rows, err := db.DB.Query(`SELECT id, name, icon, target_amount, current_amount, created_at FROM goals ORDER BY created_at DESC`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	goals := []models.Goal{}
	for rows.Next() {
		var g models.Goal
		if err := rows.Scan(&g.ID, &g.Name, &g.Icon, &g.TargetAmount, &g.CurrentAmount, &g.CreatedAt); err != nil {
			continue
		}
		goals = append(goals, g)
	}
	c.JSON(http.StatusOK, goals)
}

type createGoalReq struct {
	Name          string  `json:"name" binding:"required"`
	Icon          string  `json:"icon"`
	TargetAmount  float64 `json:"target_amount" binding:"required"`
	CurrentAmount float64 `json:"current_amount"`
}

func CreateGoal(c *gin.Context) {
	var req createGoalReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	if req.Icon == "" {
		req.Icon = "emergency"
	}

	res, err := db.DB.Exec(
		`INSERT INTO goals (name, icon, target_amount, current_amount) VALUES (?, ?, ?, ?)`,
		req.Name, req.Icon, req.TargetAmount, req.CurrentAmount,
	)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	id, _ := res.LastInsertId()
	c.JSON(http.StatusCreated, gin.H{"id": id})
}

func DeleteGoal(c *gin.Context) {
	id := c.Param("id")
	if _, err := db.DB.Exec(`DELETE FROM goals WHERE id = ?`, id); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.Status(http.StatusNoContent)
}
