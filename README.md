# 💰 DompetKu - Finance Tracker

Aplikasi pencatatan keuangan pribadi yang **100% lokal** dan **100% privat**. Semua data tersimpan di browser Anda, tidak ada server, tidak ada database cloud.

## 🌟 Fitur

### Versi Pro
- ✅ **Tambah Transaksi** - Pemasukan & Pengeluaran dengan kategori custom
- ✅ **Riwayat Lengkap** - Filter per bulan dan kategori
- ✅ **Grafik Analisis** - 4 jenis visualisasi data (Pie charts, Bar chart, Top 5 lists)
- ✅ **Kategori Custom** - Buat kategori sendiri dengan emoji
- ✅ **Export Data** - Excel & PDF
- ✅ **Backup & Restore** - JSON backup untuk keamanan data
- ✅ **Dark Mode** - Mode gelap untuk kenyamanan mata
- ✅ **Alert Hemat** - Notifikasi custom saat saldo menipis
- ✅ **Responsive** - Desktop & Mobile friendly

### Versi Simple
- ✅ **Tambah Transaksi** - Pemasukan & Pengeluaran
- ✅ **Riwayat** - Dua kolom (Pemasukan & Pengeluaran)
- ✅ **Filter Bulan** - Filter transaksi per bulan
- ✅ **Dark Mode** - Mode gelap
- ✅ **Alert Hemat** - Notifikasi custom
- ✅ **Responsive** - Desktop & Mobile friendly

## 🔒 Privasi & Keamanan

- **100% Privat** - Tidak ada yang bisa melihat data Anda, termasuk developer
- **100% Lokal** - Data dan transaksi hanya tersimpan di perangkat Anda
- **Gratis Selamanya** - Tidak perlu biaya hosting database
- **Cepat** - Data langsung tersimpan di device Anda
- **Aman** - Data tidak dikirim ke server manapun

## 🚀 Demo

- **Halaman Utama:** https://dompetku-bymjf.vercel.app
- **Versi Pro:** https://dompetku-bymjf.vercel.app/pro
- **Versi Simple:** https://dompetku-bymjf.vercel.app/simple

**Login Demo:**
- Username: `demo`
- Password: `demo`

## 💻 Teknologi

- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Storage:** LocalStorage (Browser)
- **Charts:** Chart.js
- **Export:** SheetJS (XLSX), jsPDF
- **Hosting:** Vercel

## 📦 Instalasi

### 1. Clone Repository
```bash
git clone https://github.com/mjfendin/finance-tracker.git
cd finance-tracker
```

### 2. Buka di Browser
Cukup buka file `index.html` di browser Anda. Tidak perlu install dependencies atau server!

```bash
# Atau gunakan live server
npx serve .
```

### 3. Deploy ke Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

## 📁 Struktur Project

```
finance-app/
├── index.html              # Halaman utama (landing page)
├── index-pro.html          # Versi Pro (full features)
├── index-simple.html       # Versi Simple (minimalist)
├── css/
│   └── style.css           # Styles untuk versi Pro
├── js/
│   └── app.js              # JavaScript untuk versi Pro
├── vercel.json             # Konfigurasi Vercel
├── package.json            # Package info
└── deploy-api.py           # Script deploy otomatis
```

## 🎨 Screenshots

### Halaman Utama
![Landing Page](https://via.placeholder.com/800x400?text=Landing+Page)

### Versi Pro - Dashboard
![Pro Dashboard](https://via.placeholder.com/800x400?text=Pro+Dashboard)

### Versi Pro - Grafik
![Pro Charts](https://via.placeholder.com/800x400?text=Pro+Charts)

### Dark Mode
![Dark Mode](https://via.placeholder.com/800x400?text=Dark+Mode)

## 📱 Responsive Design

Aplikasi ini fully responsive dan bekerja sempurna di:
- 💻 Desktop (1920px+)
- 💻 Laptop (1024px - 1920px)
- 📱 Tablet (768px - 1024px)
- 📱 Mobile (< 768px)

## ⚠️ Penting

**Backup Data Anda!**

Data tersimpan di LocalStorage browser. Jika Anda:
- Clear browser cache
- Uninstall browser
- Ganti device

Data Anda akan **hilang**. Gunakan fitur **Backup** untuk export data ke file JSON.

## 🛠️ Development

### Menambah Fitur Baru

1. Edit file yang sesuai (`index-pro.html` atau `index-simple.html`)
2. Test di browser
3. Deploy ke Vercel

### Deploy Manual

```bash
# Via Python script
python3 deploy-api.py

# Via Vercel CLI
vercel --prod
```

## 📄 License

MIT License - Bebas digunakan untuk personal maupun komersial.

## 👨‍💻 Author

**Weteverse**
- Twitter: [@0xmjfmjf](https://twitter.com/0xmjfmjf)
- GitHub: [@mjfendin](https://github.com/mjfendin)

## 🙏 Acknowledgments

- Chart.js untuk visualisasi data
- SheetJS untuk export Excel
- jsPDF untuk export PDF
- Vercel untuk hosting gratis

## 📞 Support

Jika ada pertanyaan atau issue, silakan buat [GitHub Issue](https://github.com/mjfendin/finance-tracker/issues).

---

**© 2026 Finance Tracker by Weteverse**

Made with ❤️ in Indonesia
# finance-tracker
