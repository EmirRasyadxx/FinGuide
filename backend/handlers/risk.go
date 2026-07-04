package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type riskProfileReq struct {
	Answers []int `json:"answers" binding:"required"`
}

// SubmitRiskProfile scores answers (each option index 0-2, higher = more aggressive)
// and maps the average to a risk profile label. Dummy scoring per requirement.
func SubmitRiskProfile(c *gin.Context) {
	var req riskProfileReq
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if len(req.Answers) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "jawaban tidak boleh kosong"})
		return
	}

	sum := 0
	for _, a := range req.Answers {
		sum += a
	}
	avg := float64(sum) / float64(len(req.Answers))

	profile := "Konservatif"
	switch {
	case avg >= 1.3:
		profile = "Agresif"
	case avg >= 0.6:
		profile = "Moderat"
	}

	c.JSON(http.StatusOK, gin.H{"risk_profile": profile, "score": avg})
}
