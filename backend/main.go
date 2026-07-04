package main

import (
	"log"

	"finguide-backend/db"
	"finguide-backend/handlers"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	db.Init("finguide.db")

	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:5173"},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Content-Type"},
		AllowCredentials: true,
	}))

	api := r.Group("/api")
	{
		auth := api.Group("/auth")
		auth.POST("/register", handlers.Register)
		auth.POST("/login", handlers.Login)

		api.POST("/risk-profile", handlers.SubmitRiskProfile)

		assets := api.Group("/assets")
		assets.GET("", handlers.ListAssets)
		assets.POST("", handlers.CreateAsset)
		assets.DELETE("/:id", handlers.DeleteAsset)

		txs := api.Group("/transactions")
		txs.GET("", handlers.ListTransactions)
		txs.POST("", handlers.CreateTransaction)

		funds := api.Group("/fund-sources")
		funds.GET("", handlers.ListFundSources)
		funds.POST("", handlers.CreateFundSource)
		funds.PUT("/:id", handlers.UpdateFundSource)
		funds.DELETE("/:id", handlers.DeleteFundSource)

		goals := api.Group("/goals")
		goals.GET("", handlers.ListGoals)
		goals.POST("", handlers.CreateGoal)
		goals.DELETE("/:id", handlers.DeleteGoal)

		notifs := api.Group("/notifications")
		notifs.GET("", handlers.ListNotifications)
		notifs.PUT("/:id/read", handlers.MarkNotificationRead)

		recs := api.Group("/recommendations")
		recs.GET("", handlers.ListRecommendations)
		recs.GET("/:id", handlers.GetRecommendation)

		api.GET("/portfolio/summary", handlers.PortfolioSummary)
		api.GET("/cash-flow/summary", handlers.CashFlowSummary)
		api.GET("/report/summary", handlers.ReportSummary)
	}

	log.Println("FinGuide API running on :8080")
	if err := r.Run(":8080"); err != nil {
		log.Fatal(err)
	}
}
