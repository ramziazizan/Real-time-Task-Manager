package main

import (
	"encoding/json"
	"fmt"
	"net/http"
)

// Definisikan struct (struktur data) untuk tugas (Task)
// Catatan: Gunakan tag JSON untuk Go (misalnya `json:"id"`)
type Task struct {
	ID          int    `json:"id"`
	Description string `json:"json:"description"`
	IsCompleted bool   `json:"completed"`
}

// Data Dummy yang akan disajikan oleh API
var tasks = []Task{
	{ID: 1, Description: "Buat API dengan GoLang", IsCompleted: true},
	{ID: 2, Description: "Implementasi Fetch dengan TypeScript", IsCompleted: false},
	{ID: 3, Description: "Deploy Frontend ke GitHub Pages", IsCompleted: false},
}

// Handler untuk endpoint /api/tasks
func getTasks(w http.ResponseWriter, r *http.Request) {
	// 1. Set Header (PENTING untuk CORS)
    // CORS (Cross-Origin Resource Sharing) harus diizinkan agar browser bisa mengakses API Anda
	w.Header().Set("Access-Control-Allow-Origin", "*") // Izinkan semua origin (*)
	w.Header().Set("Content-Type", "application/json")

	// 2. Encode struct tasks menjadi JSON dan kirim sebagai response
	json.NewEncoder(w).Encode(tasks)
}

func main() {
	// Definisikan router/endpoint
	http.HandleFunc("/api/tasks", getTasks)

	fmt.Println("Go API Server berjalan di http://localhost:8080")
	// Start server di port 8080
	if err := http.ListenAndServe(":8080", nil); err != nil {
		fmt.Println("Gagal menjalankan server:", err)
	}
}
