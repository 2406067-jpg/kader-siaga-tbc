export function getAuthErrorMessage(error: unknown): string {
  const code = typeof error === 'object' && error && 'code' in error ? String((error as { code?: string }).code) : '';

  switch (code) {
    case 'auth/email-already-in-use':
      return 'Email ini sudah terdaftar. Silakan masuk atau gunakan email lain.';
    case 'auth/invalid-email':
      return 'Format email tidak valid. Periksa kembali alamat email Anda.';
    case 'auth/weak-password':
      return 'Kata sandi terlalu lemah. Gunakan minimal 6 karakter.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Email atau kata sandi salah. Silakan coba lagi.';
    case 'auth/too-many-requests':
      return 'Terlalu banyak percobaan masuk. Tunggu sebentar lalu coba lagi.';
    case 'auth/network-request-failed':
      return 'Koneksi jaringan bermasalah. Periksa internet Anda lalu coba lagi.';
    case 'auth/popup-closed-by-user':
      return 'Proses dibatalkan. Silakan coba lagi.';
    case 'auth/operation-not-allowed':
      return 'Metode masuk tersebut belum tersedia. Gunakan masuk dengan Google.';
    case 'permission-denied':
      return 'Akses data ditolak. Pastikan aturan akses sesuai akun Anda lalu coba lagi.';
    case 'unavailable':
      return 'Layanan sementara tidak tersedia. Coba lagi beberapa saat.';
    default:
      return 'Terjadi kendala. Silakan coba lagi beberapa saat lagi.';
  }
}
