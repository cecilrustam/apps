# Kontenly Landing Page

Landing page resmi **Kontenly** — *Smart Planning, Better Posting*.

## Menjalankan Secara Lokal

1. Pastikan Node.js (disarankan v18 atau lebih baru) sudah terpasang.
2. Instal dependensi proyek:
   ```bash
   npm install
   ```
3. Jalankan server pengembangan lokal:
   ```bash
   npm run dev
   ```
4. Untuk membangun versi produksi ke folder `dist`:
   ```bash
   npm run build
   ```

## Konfigurasi Konten & Mockup

- Semua teks halaman (headline, fitur, langkah, tim, kontak) dan konstanta `APP_URL` berada di `src/content.ts`.
- Gambar mockup HP disimpan di folder `public/mockups/` dengan nama file:
  - `fitur-1-calendar.png`
  - `fitur-2-management.png`
  - `fitur-3-report.png`
  - `langkah-1-rencanakan.png`
  - `langkah-2-publikasikan.png`
  - `langkah-3-evaluasi.png`

## Sinkronisasi ke GitHub

1. Inisialisasi repositori dan commit perubahan:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Kontenly landing page"
   ```
2. Hubungkan ke repositori GitHub lalu push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/kontenly-team/kontenly.git
   git push -u origin main
   ```

## Deploy ke Vercel

1. Masuk ke [Vercel](https://vercel.com) dan pilih **Add New Project**, lalu impor repositori GitHub proyek ini.
2. Gunakan pengaturan build berikut:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Klik **Deploy**. Proyek ini tidak memerlukan variabel environment maupun backend tambahan.
