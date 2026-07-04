package handlers

import (
	"net/http"

	"finguide-backend/db"
	"finguide-backend/models"

	"github.com/gin-gonic/gin"
)

type registerReq struct {
	FullName string `json:"full_name" binding:"required"`
	Email    string `json:"email" binding:"required"`
	Password string `json:"password" binding:"required"`
}

type loginReq struct {
	Email    string `json:"email" binding:"required"`
	Password string `json:"password" binding:"required"`
}

// Register creates a new user. Mock auth: password stored plain for simplicity (dev only).
func Register(c *gin.Context) {
	var req registerReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	res, err := db.DB.Exec(
		`INSERT INTO users (full_name, email, password) VALUES (?, ?, ?)`,
		req.FullName, req.Email, req.Password,
	)
	if err != nil {
		c.JSON(http.StatusConflict, gin.H{"error": "email sudah terdaftar"})
		return
	}
	id, _ := res.LastInsertId()

	c.JSON(http.StatusCreated, models.User{ID: id, FullName: req.FullName, Email: req.Email})
}

func Login(c *gin.Context) {
	var req loginReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	var u models.User
	err := db.DB.QueryRow(
		`SELECT id, full_name, email FROM users WHERE email = ? AND password = ?`,
		req.Email, req.Password,
	).Scan(&u.ID, &u.FullName, &u.Email)

	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "email atau kata sandi salah"})
		return
	}

	c.JSON(http.StatusOK, u)
}
