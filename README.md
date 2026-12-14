# KADER SIAGA TBC

Aplikasi web edukasi dan pelatihan interaktif **"KADER SIAGA TBC"** — Modul Pelatihan Multimedia untuk Mendukung Pengendalian Tuberkulosis.

## Identitas Proyek
- **Mata Kuliah:** Sistem Multimedia
- **Program Studi:** Teknik Informatika, Fakultas Ilmu Komputer, Institut Teknologi Garut (ITG)
- **Dosen Pengampu:** Dewi Tresnawati, S.Pt., M.T.
- **Kelompok 5:**
  - M. Ramzy Sunda Permana (2406041) — Project Manager & Riset
  - Fauziah Zaenudin (2406061) — Penulis Naskah & Desainer Grafis
  - Dicki Firgiawan (2406067) — programer
  - Ilham Rizki Risnandi (2406070) — Animator/Videografer & Audio Engineer

## Fitur Utama
- **Login wajib** sebelum akses penuh (form lengkap + masuk cepat Kader Demo / Tim Penguji).
- **Landing page** dengan hero, 5 elemen multimedia, ringkasan progres, dan akses cepat 6 menu.
- **6 Menu utama:** Beranda, Modul Pelatihan (6 bab), Pusat Media, Kuis & Evaluasi, Profil Saya, Info Proyek & Etika TBC.
- **Mode Siang/Malam** (tersimpan di `localStorage`).
- **Profil dapat diedit:** nama, role, wilayah tugas, kontak, bio, avatar (preset / upload lokal / URL) + reset progres.
- **Pusat Media:** pasang/ganti video & gambar/audio via upload lokal atau URL, edit metadata (judul, caption, atribusi, transkrip), filter, ekspor/impor JSON, reset default.
- **6 Modul materi TBC lengkap:** Pengenalan, Deteksi Dini, Skrining, Investigasi Kontak, Akses Layanan, Evaluasi (dengan slot video/gambar per bab, status baca, catatan kader).
- **Kuis interaktif 10 soal** dengan pembahasan, skor 0–100, status lulus (>=70), dan riwayat tersimpan.
- **Halaman Etika & Info Proyek:** pedoman etika kesehatan, sumber rujukan (Kemenkes RI, WHO, Puskesmas/Dinkes Garut), identitas tim, dan panduan showcase.
- **Persistensi lokal:** sesi, profil, tema, progres, catatan, kuis, dan metadata media tersimpan di `localStorage`.
- **Responsif** (desktop/tablet/mobile) dengan navbar + drawer mobile.

## Teknologi
- React + Vite + TypeScript
- Tailwind CSS (v4)
- React Router
- Lucide React (ikon)
- Penyimpanan: `localStorage` (tanpa backend)

## Struktur Folder
```text
kader-siaga-tbc/
├─ public/
│  └─ favicon.svg
├─ src/
│  ├─ components/
│  │  ├─ Layout.tsx          # Shell navigasi, header, drawer, footer, avatar
│  │  └─ MediaDisplay.tsx    # Render video/gambar/audio + placeholder edukatif
│  ├─ data/
│  │  └─ content.ts          # 6 modul, 10 soal kuis, data tim, media default
│  ├─ pages/
│  │  ├─ Login.tsx           # Gerbang masuk + login cepat
│  │  ├─ Home.tsx            # Landing/beranda
│  │  ├─ Modul.tsx           # Daftar & detail modul pembelajaran
│  │  ├─ Media.tsx           # Pusat media (upload/URL/metadata/ekspor-impor)
│  │  ├─ Quiz.tsx            # Kuis interaktif & riwayat
│  │  ├─ Profil.tsx          # Edit profil, avatar, progres
│  │  └─ About.tsx           # Etika, rujukan, identitas proyek, panduan
│  ├─ App.tsx                # Routing & guard login
│  ├─ store.tsx              # State global + localStorage persistence
│  ├─ types.ts               # TypeScript types
│  ├─ main.tsx               # Entry point
│  └─ index.css              # Tailwind + style dasar
├─ index.html
├─ package.json
├─ tsconfig.json
└─ vite.config.ts
```

## Cara Menjalankan

### Prasyarat
- Node.js 18+ (disarankan Node.js 20+)
- npm

### Windows PowerShell
```powershell
cd "C:\Users\RIKA BANOWATI\kader-siaga-tbc"
npm install
npm run dev
```
Lalu buka URL yang tampil (biasanya `http://localhost:5173`).

### Terminal Bash / Linux / macOS / WSL
```bash
cd kader-siaga-tbc
npm install
npm run dev
```

### Build produksi
```bash
npm run build
npm run preview
```

## Catatan Penggunaan Media
- **Gambar lokal:** disimpan sebagai data lokal (persisten di browser pada perangkat yang sama).
- **Video/audio lokal:** dipasang sebagai object URL untuk demo/presentasi (praktis saat showcase). Untuk penggunaan permanen lintas perangkat, gunakan URL/hosting atau file yang di-host.
- **Ekspor/Impor JSON:** untuk menyimpan/memindahkan metadata konfigurasi media.

## Catatan Etika Kesehatan
Aplikasi ini untuk **edukasi kader**, bukan pengganti diagnosis medis atau resep obat. Selalu rujuk keputusan klinis ke dokter/tenaga kesehatan/Puskesmas. Konten disusun dengan prinsip anti-stigma dan menjaga privasi.

## Sumber Rujukan
- Kementerian Kesehatan Republik Indonesia (Kemenkes RI / TBC Indonesia)
- WHO Global TB Programme
- Puskesmas / Dinas Kesehatan Kabupaten Garut

## Verifikasi yang Dilakukan
- `npm run build` berhasil (TypeScript + Vite production build).
- Routing login-guard, navigasi 6 menu, dark mode, profil, modul, media, kuis, dan localStorage persistence diimplementasikan.
