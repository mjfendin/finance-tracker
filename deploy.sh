#!/bin/bash

# ========================================
# DEPLOY FINANCE APP KE VERCEL
# ========================================

echo "🚀 Finance Tracker App - Vercel Deployment"
echo "=========================================="
echo ""

# Token Vercel
VERCEL_TOKEN="YOUR_VERCEL_TOKEN"

# Cek apakah di directory yang benar
if [ ! -f "index-pro.html" ]; then
    echo "❌ Error: File index-pro.html tidak ditemukan!"
    echo "   Pastikan Anda berada di directory ~/finance-app"
    exit 1
fi

echo "✅ File aplikasi ditemukan"
echo ""

# Cek Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "📦 Vercel CLI belum terinstall"
    echo ""
    echo "Silakan install dengan salah satu cara berikut:"
    echo ""
    echo "Cara 1: Via npm (Recommended)"
    echo "  npm install -g vercel"
    echo ""
    echo "Cara 2: Via yarn"
    echo "  yarn global add vercel"
    echo ""
    echo "Cara 3: Via pnpm"
    echo "  pnpm add -g vercel"
    echo ""
    echo "Setelah install, jalankan script ini lagi."
    exit 1
fi

echo "✅ Vercel CLI terinstall"
echo ""

# Deploy
echo "🚀 Deploying to Vercel..."
echo ""

vercel --prod --token "$VERCEL_TOKEN" --yes

echo ""
echo "=========================================="
echo "✅ Deploy selesai!"
echo ""
echo "📝 Catatan:"
echo "  - URL deployment akan muncul di output di atas"
echo "  - Simpan URL tersebut untuk akses aplikasi"
echo "  - Default login: demo / demo"
echo ""
echo "🔄 Update deployment:"
echo "  Jalankan script ini lagi setiap ada perubahan"
echo ""
