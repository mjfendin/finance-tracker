# 💰 Aplikasi Laporan Keuangan Pro

Aplikasi web-based lengkap untuk mencatat dan menganalisis keuangan pribadi dengan fitur multi-user, grafik, export, dan backup.

## ✨ Fitur Lengkap

### 🔐 Multi-User dengan Login
- ✅ Sistem login dan registrasi
- ✅ Data terpisah per user
- ✅ Demo account: username `demo`, password `demo`

### 💰 Manajemen Transaksi
- ✅ Tambah pemasukan dan pengeluaran
- ✅ Kategori lengkap dengan emoji
- ✅ Keterangan dan tanggal transaksi
- ✅ Edit dan hapus transaksi
- ✅ Filter berdasarkan tipe, bulan, dan kategori

### 📊 Grafik & Visualisasi
- ✅ Pie Chart - Pengeluaran per kategori
- ✅ Bar Chart - Ringkasan keuangan
- ✅ Line Chart - Tren 6 bulan terakhir
- ✅ Statistik kategori dengan persentase

### 🏷️ Kategori Custom
- ✅ Tambah kategori sendiri
- ✅ Pilih emoji untuk kategori
- ✅ Kategori pemasukan dan pengeluaran
- ✅ Hapus kategori custom

### 📤 Export Data
- ✅ Export ke Excel (.xlsx)
- ✅ Export ke PDF
- ✅ Format rapi dan siap print

### 💾 Backup & Restore
- ✅ Backup semua data ke file JSON
- ✅ Restore data dari backup
- ✅ Aman dan mudah

### 📱 Responsive Design
- ✅ Mobile-friendly
- ✅ Tablet-friendly
- ✅ Desktop-optimized

## 🚀 Cara Menggunakan

### Opsi 1: Langsung di Browser
```bash
cd ~/finance-app
python3 -m http.server 8080
```
Buka: http://localhost:8080/index-pro.html

### Opsi 2: Double-click
Buka file `index-pro.html` langsung di browser

## 👤 Demo Account

Login dengan:
- **Username**: demo
- **Password**: demo

Atau daftar akun baru!

## 📁 Struktur File

```
finance-app/
├── index.html          # Versi simple
├── index-pro.html      # Versi lengkap (PRO)
├── css/
│   └── style.css       # Styling lengkap
├── js/
│   └── app.js          # Logic aplikasi
└── README.md           # Dokumentasi
```

## 🎨 Kategori Default

**Pemasukan:**
- 💼 Gaji
- 🎁 Bonus
- 📈 Investasi
- 💵 Lainnya

**Pengeluaran:**
- 🍔 Makanan
- 🚗 Transport
- 🛒 Belanja
- 📱 Tagihan
- 🎮 Hiburan
- 💊 Kesehatan
- 📚 Pendidikan
- 📦 Lain-lain

## 🔧 Teknologi

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Chart**: Chart.js v4
- **Export Excel**: SheetJS (xlsx)
- **Export PDF**: jsPDF
- **Storage**: LocalStorage (browser)

## 📊 Fitur Grafik

### 1. Pie Chart
Menampilkan distribusi pengeluaran per kategori dalam bentuk lingkaran

### 2. Bar Chart
Perbandingan pemasukan, pengeluaran, dan saldo dalam bentuk batang

### 3. Line Chart
Tren pemasukan dan pengeluaran selama 6 bulan terakhir

## 💾 Penyimpanan Data

- Data disimpan di **LocalStorage** browser
- Setiap user memiliki data terpisah
- Data tetap ada meskipun browser ditutup
- ⚠️ Data hilang jika cache browser dibersihkan
- 💡 Gunakan fitur **Backup** untuk keamanan data

## 🔒 Keamanan

- Password disimpan di LocalStorage (untuk demo)
- Untuk production, gunakan backend dengan enkripsi
- Setiap user hanya bisa akses data sendiri

## 📱 Fitur Mobile

- Touch-friendly interface
- Responsive layout
- Swipe-able tabs
- Optimized untuk layar kecil

## 🌐 Deploy Online

### GitHub Pages
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <your-repo>
git push -u origin main
```
Aktifkan GitHub Pages di Settings

### Netlify
Drag & drop folder `finance-app` ke Netlify

### Vercel
```bash
vercel deploy
```

## 🎯 Roadmap

- [ ] Dark mode
- [ ] Recurring transactions
- [ ] Budget planning
- [ ] Notifications
- [ ] Cloud sync
- [ ] Mobile app (PWA)

## 📝 Lisensi

MIT License - Free to use

## 🤝 Kontribusi

Pull requests welcome!

## 📧 Support

Untuk pertanyaan atau bug report, buat issue di repository.

---

**Dibuat dengan ❤️ untuk membantu mengelola keuangan pribadi**
