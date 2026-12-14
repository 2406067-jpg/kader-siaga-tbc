# Firebase Setup (Auth + Firestore) — KADER SIAGA TBC

Dokumen ini menyiapkan integrasi **Firebase Authentication (Email/Password)** dan **Cloud Firestore** untuk akun kader asli, profil, progres bab (1–6), dan riwayat kuis evaluasi. Aset gambar tetap statis di `src/assets/` (tanpa fitur upload media di UI).

## 1) Audit singkat (kondisi saat ini)
- **Auth saat ini (sebelum cloud aktif):** login lokal berbasis input nama+email dan sesi disimpan di `localStorage` key `kader-siaga-tbc-v1` (`src/store.tsx`).
- **Profil kader:** `name, email, role, wilayah, kontak, bio, avatar` (disimpan di state/localStorage; avatar dikelola manual via kode).
- **Progres modul:** `moduleStatus` (Bab `m1`–`m6`: `belum|sedang|selesai`), `moduleNotes`, `lastModuleId`.
- **Kuis evaluasi:** `quizAttempts[]` berisi `{date, score, correct, total, passed}` (maks 20 riwayat).
- **Integrasi yang disiapkan:** bila Firebase dikonfigurasi (`.env`), app memakai Firebase Auth + Firestore per UID; bila belum, app fallback ke mode lokal agar tetap bisa dipakai.

## 2) Langkah setup Firebase Console
1. Buka **Firebase Console** → **Add project** (atau pilih project existing).
2. Masuk ke **Build > Authentication**:
   - Klik **Get started**
   - Tab **Sign-in method** → aktifkan **Email/Password** (Enable) → Save.
3. Masuk ke **Build > Firestore Database**:
   - Klik **Create database**
   - Pilih mode **Production** (disarankan)
   - Pilih lokasi server terdekat.
4. (Wajib untuk web app) Tambahkan app web:
   - Project settings (ikon gear) → **General** → **Your apps** → **Web (`</>`)**
   - Register app → salin config (`apiKey`, `authDomain`, dll).
5. Isi file `.env` (lihat bagian Environment Variable).
6. Pasang Firestore Security Rules (bagian Rules di bawah).
7. Jalankan app: `npm run dev` lalu coba **Daftar Akun** dan **Masuk**.

## 3) Environment Variable (.env)
Gunakan file `.env` (jangan commit) dan `.env.example` (template).

```env
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...firebaseapp.com
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

Catatan:
- Konfigurasi Firebase Web API key **bukan** secret server-side, tetapi tetap jangan commit `.env`.
- Setelah mengubah `.env`, restart dev server Vite.

## 4) Struktur dokumen Firestore (per UID)
Koleksi utama:

- `users/{uid}` (dokumen profil + progres ringkas/sinkron cepat)
  - `uid: string`
  - `profile: { name, email, role: "Kader Edukasi TBC", wilayah, kontak, bio, avatar, avatarType }`
  - `progress: { moduleStatus, moduleNotes, quizAttempts, lastModuleId }`
  - `createdAt: serverTimestamp`
  - `updatedAt: serverTimestamp`
  - `migratedFromLocalAt?: serverTimestamp` (jika migrasi dari localStorage)

- `users/{uid}/quizAttempts/{attemptId}` (opsional, riwayat detail/audit; app juga simpan ringkasan di `users/{uid}.progress.quizAttempts`)
  - `date: string (ISO)`
  - `score: number`
  - `correct: number`
  - `total: number`
  - `passed: boolean`
  - `createdAt: serverTimestamp`

### Contoh struktur `moduleStatus`
```json
{
  "m1": "selesai",
  "m2": "sedang",
  "m3": "belum",
  "m4": "belum",
  "m5": "belum",
  "m6": "belum"
}
```

## 5) Firestore Security Rules (per UID)
Gunakan rules ini di Firestore Rules:

```rules
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    function signedIn() {
      return request.auth != null;
    }

    function isOwner(uid) {
      return signedIn() && request.auth.uid == uid;
    }

    // Dokumen user utama (profil + progres)
    match /users/{uid} {
      allow read, create, update, delete: if isOwner(uid);

      // Subcollection riwayat kuis
      match /quizAttempts/{attemptId} {
        allow read, create, update, delete: if isOwner(uid);
      }
    }

    // Default deny
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### (Opsional, lebih ketat) Validasi field dasar
Bisa ditambahkan validasi tipe/field pada `users/{uid}` untuk hardening, tetapi rules dasar per-UID di atas sudah cukup untuk kebutuhan app ini.

## 6) Perilaku sinkronisasi & migrasi localStorage
- Saat login/register Firebase berhasil, app memastikan dokumen `users/{uid}` ada (`ensureUserData`).
- Jika akun cloud baru dan perangkat punya progres lokal (`moduleStatus` bukan default / ada riwayat kuis / catatan), progres lokal akan **di-merge** ke cloud (migrasi aman).
- Progres bab, catatan, dan hasil kuis akan diupdate ke Firestore per UID saat user berinteraksi.
- Cache lokal (`localStorage`) tetap dipakai untuk preferensi UI (mis. tema) dan fallback saat Firebase belum dikonfigurasi.

## 7) File kode yang disiapkan
- `src/lib/firebase.ts` — init Firebase + deteksi konfigurasi `.env`
- `src/lib/firebaseErrors.ts` — pesan error auth yang ramah (Indonesia)
- `src/services/auth.ts` — register/login/logout (Firebase Auth)
- `src/services/userData.ts` — CRUD profil/progres/kuis (Firestore)
- `src/store.tsx` — state global + sync cloud/local fallback
- `src/pages/Login.tsx` — form login/daftar email+password + validasi

## 8) Checklist uji cepat
1. Isi `.env` dengan config Firebase web app.
2. Aktifkan Email/Password di Authentication.
3. Publish Firestore rules per UID.
4. Jalankan `npm run dev`.
5. Daftar akun baru → cek dokumen `users/{uid}` terbentuk.
6. Buka bab, tandai selesai, kerjakan kuis → cek `progress` ter-update.
7. Logout lalu login lagi (atau device lain) → progres terbaca dari akun yang sama.

## 9) Catatan keamanan
- Jangan taruh service account / secret server di frontend.
- Jangan aktifkan fitur upload media ke UI (sesuai kebutuhan project); aset tetap di `src/assets/`.
- Untuk produksi, pertimbangkan verifikasi email / reset password (bisa ditambah berikutnya).
