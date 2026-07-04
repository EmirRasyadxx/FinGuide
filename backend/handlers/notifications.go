package handlers

import (
	"net/http"

	"finguide-backend/db"
	"finguide-backend/models"

	"github.com/gin-gonic/gin"
)

func ListNotifications(c *gin.Context) {
	rows, err := db.DB.Query(`SELECT id, title, body, time, read, type FROM notifications ORDER BY id DESC`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	defer rows.Close()

	items := []models.Notification{}
	for rows.Next() {
		var n models.Notification
		var readInt int
		if err := rows.Scan(&n.ID, &n.Title, &n.Body, &n.Time, &readInt, &n.Type); err != nil {
			continue
		}
		n.Read = readInt == 1
		items = append(items, n)
	}
	c.JSON(http.StatusOK, items)
}

func MarkNotificationRead(c *gin.Context) {
	id := c.Param("id")
	if _, err := db.DB.Exec(`UPDATE notifications SET read = 1 WHERE id = ?`, id); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.Status(http.StatusOK)
}
