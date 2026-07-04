package handlers

import (
	"net/http"
	"strconv"

	"finguide-backend/models"

	"github.com/gin-gonic/gin"
)

// Dummy recommendation data — scope decided as static (no real AI logic yet).
var recommendations = []models.Recommendation{
	{
		ID:        1,
		Category:  "OBLIGASI PEMERINTAH",
		Title:     "Peluang SBN Ritel SR019",
		RiskLevel: "Sedang",
		Summary:   "Proyeksi return stabil 6.5% p.a. Cocok untuk profil moderat.",
		Reasoning: "Berdasarkan analisis tren pasar dan profil risiko moderat Anda, aset ini menunjukkan stabilitas pertumbuhan fundamental yang solid selama 5 tahun terakhir. Algoritma kami mendeteksi momentum positif dari laporan pendapatan kuartal terbaru, selaras dengan tujuan investasi jangka panjang Anda untuk akumulasi kekayaan yang stabil dengan volatilitas rendah.",
		Pros: []string{
			"Dijamin oleh negara, risiko gagal bayar sangat rendah.",
			"Kupon mengambang dengan batas minimum (floating with floor).",
			"Cocok untuk melindungi nilai aset dari inflasi.",
		},
		Cons: []string{
			"Likuiditas lebih rendah dibanding saham blue-chip.",
			"Potensi keuntungan terbatas dibanding aset berisiko tinggi.",
		},
	},
	{
		ID:        2,
		Category:  "REKSA DANA SAHAM",
		Title:     "Mandiri Investa Equity",
		RiskLevel: "Tinggi",
		Summary:   "Cocok untuk target jangka panjang dengan potensi pertumbuhan kapital di atas rata-rata pasar. Fokus pada saham blue-chip.",
		Reasoning: "Reksa dana ini dikelola aktif dengan fokus pada saham-saham blue-chip berkapitalisasi besar yang secara historis memberikan pertumbuhan di atas rata-rata IHSG dalam jangka panjang.",
		Pros: []string{
			"Potensi pertumbuhan kapital tinggi dalam jangka panjang.",
			"Dikelola oleh manajer investasi profesional.",
		},
		Cons: []string{
			"Fluktuasi nilai bisa signifikan dalam jangka pendek.",
			"Bukan pilihan ideal untuk kebutuhan dana darurat.",
		},
	},
	{
		ID:        3,
		Category:  "REKSA DANA PASAR UANG",
		Title:     "BCA Dana Likuid",
		RiskLevel: "Rendah",
		Summary:   "Pilihan stabil untuk memarkir dana darurat. Menawarkan likuiditas tinggi dengan imbal hasil yang lebih baik dari deposito.",
		Reasoning: "Instrumen pasar uang dengan durasi pendek dan risiko kredit minimal, sangat sesuai untuk kebutuhan dana darurat yang memerlukan akses cepat tanpa risiko penurunan nilai pokok.",
		Pros: []string{
			"Likuiditas tinggi, dapat dicairkan kapan saja.",
			"Risiko penurunan nilai pokok sangat rendah.",
		},
		Cons: []string{
			"Imbal hasil relatif rendah dibanding instrumen lain.",
			"Kurang efektif untuk melawan inflasi jangka panjang.",
		},
	},
}

func ListRecommendations(c *gin.Context) {
	c.JSON(http.StatusOK, recommendations)
}

func GetRecommendation(c *gin.Context) {
	id, _ := strconv.ParseInt(c.Param("id"), 10, 64)
	for _, r := range recommendations {
		if r.ID == id {
			c.JSON(http.StatusOK, r)
			return
		}
	}
	c.JSON(http.StatusNotFound, gin.H{"error": "rekomendasi tidak ditemukan"})
}
