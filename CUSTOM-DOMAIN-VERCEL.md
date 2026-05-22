# 🌐 Custom Domain Vercel - dompetku.vercel.app

## ✅ Ya, Bisa Custom Domain!

Anda bisa mengubah dari:
```
https://finance-tracker-app-brown.vercel.app
```

Menjadi:
```
https://dompetku.vercel.app
```

---

## 🎯 2 Cara Custom Domain

### Cara 1: Via Vercel Dashboard (Termudah) ⭐

#### Step 1: Login ke Vercel
1. Buka: https://vercel.com/login
2. Login dengan akun Anda

#### Step 2: Pilih Project
1. Buka Dashboard: https://vercel.com/dashboard
2. Cari project: `finance-tracker-app` atau `finance-tracker-xxx`
3. Klik project tersebut

#### Step 3: Settings → General
1. Klik tab **Settings** (di atas)
2. Klik **General** (sidebar kiri)
3. Scroll ke bagian **Project Name**
4. Ubah nama project menjadi: `dompetku`
5. Klik **Save**

#### Step 4: Vercel Otomatis Update Domain
Setelah save, Vercel akan otomatis update domain menjadi:
```
https://dompetku.vercel.app
```

**Selesai!** ✅

---

### Cara 2: Via Vercel CLI

#### Step 1: Install Vercel CLI (jika belum)
```bash
npm install -g vercel
```

#### Step 2: Login
```bash
vercel login
```

#### Step 3: Link Project
```bash
cd ~/finance-app
vercel link
```

Pilih project yang ada (finance-tracker-xxx)

#### Step 4: Update Project Name
```bash
vercel project rm finance-tracker-xxx
vercel --name dompetku --prod
```

Atau edit via dashboard (lebih mudah)

---

## 📋 Langkah Detail (Via Dashboard)

### 1. Login ke Vercel
```
URL: https://vercel.com/login
```

**Login dengan:**
- GitHub
- GitLab
- Bitbucket
- Email

### 2. Buka Dashboard
```
URL: https://vercel.com/dashboard
```

Anda akan melihat list project Anda:
```
┌─────────────────────────────────────┐
│ Projects                            │
├─────────────────────────────────────┤
│ finance-tracker-xxx                 │ ← Klik ini
│ finance-tracker-app-brown           │
│ ...                                 │
└─────────────────────────────────────┘
```

### 3. Masuk ke Project Settings
```
Klik project → Settings (tab atas)
```

### 4. Edit Project Name
```
Settings → General → Project Name

┌─────────────────────────────────────┐
│ Project Name                        │
├─────────────────────────────────────┤
│ [finance-tracker-xxx]               │ ← Ubah ini
│                                     │
│ Ubah menjadi: dompetku             │
│                                     │
│ [Save]                              │
└─────────────────────────────────────┘
```

### 5. Vercel Update Domain
Setelah save, Vercel otomatis update:
```
Old: https://finance-tracker-xxx.vercel.app
New: https://dompetku.vercel.app
```

**Domain lama akan redirect ke domain baru!**

---

## ⚠️ Catatan Penting

### 1. Nama Harus Unik
- Nama `dompetku` harus **belum dipakai** user lain
- Jika sudah dipakai, coba:
  - `dompetku-app`
  - `dompetku-finance`
  - `dompetku-tracker`
  - `dompetku-[username]`

### 2. Domain Lama Tetap Aktif
- Domain lama akan **redirect** ke domain baru
- User yang pakai link lama tetap bisa akses

### 3. Deployment History Tetap Ada
- Semua deployment history tetap tersimpan
- Tidak ada data yang hilang

### 4. Custom Domain Gratis
- Subdomain `.vercel.app` **gratis**
- Tidak perlu bayar

---

## 🔍 Cek Ketersediaan Nama

### Via Browser
1. Coba akses: https://dompetku.vercel.app
2. Jika muncul **404** → nama tersedia ✅
3. Jika muncul website lain → nama sudah dipakai ❌

### Via Vercel Dashboard
1. Saat edit project name
2. Vercel akan validasi otomatis
3. Jika nama sudah dipakai, akan muncul error

---

## 🎨 Alternatif Nama (Jika dompetku Sudah Dipakai)

Jika `dompetku` sudah dipakai, coba:

### Variasi 1: Tambah Suffix
```
dompetku-app
dompetku-finance
dompetku-tracker
dompetku-online
dompetku-web
```

### Variasi 2: Tambah Prefix
```
my-dompetku
app-dompetku
web-dompetku
```

### Variasi 3: Gabung Kata
```
dompetdigital
dompetpintar
dompetcerdas
dompetsaya
```

### Variasi 4: Tambah Username
```
dompetku-mjfmjf
dompetku-weteverse
```

---

## 🚀 Setelah Custom Domain

### URL Baru Anda:
```
https://dompetku.vercel.app
```

### Semua Route Tetap Sama:
```
Homepage:      https://dompetku.vercel.app
Versi Pro:     https://dompetku.vercel.app/pro
Versi Simple:  https://dompetku.vercel.app/simple
```

### Share Link Baru:
```
Kirim ke user: https://dompetku.vercel.app
```

---

## 📊 Perbandingan

| Aspek | Sebelum | Sesudah |
|-------|---------|---------|
| Domain | finance-tracker-app-brown.vercel.app | dompetku.vercel.app |
| Panjang | 40 karakter | 22 karakter |
| Mudah Diingat | ❌ Sulit | ✅ Mudah |
| Branding | ❌ Generic | ✅ Personal |
| Professional | ⚠️ Biasa | ✅ Lebih baik |

---

## 🎯 Langkah Cepat (Summary)

### Via Vercel Dashboard:
1. Login: https://vercel.com/login
2. Dashboard: https://vercel.com/dashboard
3. Klik project Anda
4. Settings → General
5. Project Name → Ubah ke `dompetku`
6. Save
7. **Selesai!** ✅

**Waktu:** 2-3 menit

---

## 🔗 Custom Domain Sendiri (Optional)

Jika Anda punya domain sendiri (contoh: `dompetku.com`):

### Step 1: Beli Domain
```
- Namecheap
- GoDaddy
- Cloudflare
- Niagahoster (Indonesia)
```

### Step 2: Add Domain di Vercel
```
Settings → Domains → Add Domain
Masukkan: dompetku.com
```

### Step 3: Update DNS
```
Vercel akan kasih instruksi DNS:
- Type: CNAME
- Name: @
- Value: cname.vercel-dns.com
```

### Step 4: Tunggu Propagasi
```
Waktu: 5 menit - 48 jam
Biasanya: 10-30 menit
```

**Hasil:**
```
https://dompetku.com
```

---

## 💰 Biaya

### Subdomain Vercel (.vercel.app)
```
✅ GRATIS
```

### Custom Domain Sendiri
```
💰 Rp 100.000 - 200.000 / tahun
(tergantung registrar)
```

---

## ✅ Checklist

- [ ] Login ke Vercel Dashboard
- [ ] Pilih project finance-tracker
- [ ] Buka Settings → General
- [ ] Ubah Project Name ke `dompetku`
- [ ] Save
- [ ] Test URL baru: https://dompetku.vercel.app
- [ ] Update link di dokumentasi
- [ ] Share link baru ke user

---

## 🐛 Troubleshooting

### Error: "Project name already taken"
**Solusi:**
- Nama sudah dipakai user lain
- Coba nama lain: `dompetku-app`, `dompetku-finance`, dll

### Error: "Invalid project name"
**Solusi:**
- Hanya boleh: huruf kecil, angka, dash (-)
- Tidak boleh: spasi, underscore (_), karakter khusus

### Domain lama masih muncul
**Solusi:**
- Clear browser cache
- Tunggu 5-10 menit untuk propagasi
- Coba incognito mode

---

## 📝 Kesimpulan

**Ya, Anda bisa custom domain menjadi `dompetku.vercel.app`!**

**Cara termudah:**
1. Login Vercel Dashboard
2. Settings → General → Project Name
3. Ubah ke `dompetku`
4. Save

**Waktu:** 2-3 menit
**Biaya:** Gratis
**Hasil:** https://dompetku.vercel.app

---

**Apakah Anda ingin saya bantu custom domain sekarang?**

Atau Anda bisa lakukan sendiri via dashboard (sangat mudah).

Jika nama `dompetku` sudah dipakai, beri tahu saya dan saya akan sarankan alternatif nama yang bagus!
