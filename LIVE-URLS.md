# 🌐 Aplikasi Finance Tracker - Live URLs

## ✅ Deploy Berhasil!

Aplikasi sudah live dengan **2 versi** yang bisa diakses:

---

## 🔗 URL Akses

### 🏠 Homepage (Versi Pro)
```
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app
```
atau
```
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app/pro
```

### 📱 Versi Simple
```
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app/simple
```

### 📄 Akses Langsung File
```
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app/index-pro.html
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app/index-simple.html
```

---

## 🔑 Login Default

**Kedua versi menggunakan login yang sama:**
- Username: `demo`
- Password: `demo`

---

## 📊 Perbedaan Versi

### Versi Pro (index-pro.html)
- ✅ Fitur lengkap
- ✅ Grafik statistik interaktif
- ✅ Export Excel (dengan styling profesional)
- ✅ Export PDF (dengan styling profesional)
- ✅ Filter transaksi
- ✅ Multi-user support
- ✅ Tab navigation (Tambah, Riwayat, Grafik, Pengaturan)

### Versi Simple (index-simple.html)
- ✅ Fitur dasar
- ✅ Pencatatan pemasukan & pengeluaran
- ✅ Riwayat transaksi
- ✅ Summary (total pemasukan, pengeluaran, saldo)
- ✅ Lebih ringan dan cepat
- ✅ UI lebih sederhana

---

## 🎯 Routing Configuration

File `vercel.json` sudah dikonfigurasi dengan routing:

```json
{
  "routes": [
    {
      "src": "/",
      "dest": "/index-pro.html"
    },
    {
      "src": "/simple",
      "dest": "/index-simple.html"
    },
    {
      "src": "/pro",
      "dest": "/index-pro.html"
    }
  ]
}
```

**Artinya:**
- `/` → Versi Pro (default)
- `/simple` → Versi Simple
- `/pro` → Versi Pro (alias)

---

## 🧪 Test Aplikasi

### Test Versi Pro
1. Buka: https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app
2. Login: demo / demo
3. Test fitur:
   - ✅ Tambah transaksi
   - ✅ Lihat grafik
   - ✅ Export Excel
   - ✅ Export PDF
   - ✅ Filter transaksi

### Test Versi Simple
1. Buka: https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app/simple
2. Login: demo / demo
3. Test fitur:
   - ✅ Tambah transaksi
   - ✅ Lihat riwayat
   - ✅ Lihat summary

---

## 📱 Share Links

**Untuk pengguna umum (fitur lengkap):**
```
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app
```

**Untuk pengguna yang ingin versi simple:**
```
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app/simple
```

---

## 🔄 Update Deployment

Jika ada perubahan:

```bash
cd ~/finance-app
python3 deploy-api.py
```

Kedua versi akan ter-update otomatis.

---

## 📊 Monitoring

Dashboard Vercel:
```
https://vercel.com/dashboard
```

Dari dashboard Anda bisa:
- Lihat analytics
- Monitor performance
- Cek deployment logs
- Rollback jika diperlukan

---

## ✨ Fitur Deployment

- ✅ **2 versi** dalam 1 deployment
- ✅ **HTTPS** otomatis
- ✅ **CDN Global** (cepat di seluruh dunia)
- ✅ **Auto-scaling**
- ✅ **99.99% uptime**
- ✅ **Custom routing**

---

## 🌐 Custom Domain (Optional)

Jika ingin custom domain, Anda bisa setup:

**Contoh:**
- `finance.yourdomain.com` → Versi Pro
- `finance.yourdomain.com/simple` → Versi Simple

Setup di Vercel Dashboard → Settings → Domains

---

**KEDUA VERSI SUDAH LIVE!** 🎉

**Versi Pro:**
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app

**Versi Simple:**
https://finance-tracker-dnya0e5jk-mjfendins-projects.vercel.app/simple

Login: **demo** / **demo**

Silakan test kedua versi!
