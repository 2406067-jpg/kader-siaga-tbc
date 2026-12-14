import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';
import { isFirebaseConfigured } from '../lib/firebase';
import { ShieldCheck, Sparkles, HeartHandshake, BookOpen, Stethoscope, Users, Sun, Moon, ArrowRight } from 'lucide-react';

function GoogleLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.654 32.657 29.223 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"/>
      <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"/>
      <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"/>
      <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"/>
    </svg>
  );
}

export default function Login() {
  const { loginWithGoogle, state, toggleTheme, authBusy } = useApp();
  const nav = useNavigate();
  const [err, setErr] = useState('');
  const [info, setInfo] = useState('');

  const handleGoogle = async () => {
    setErr('');
    setInfo('');
    if (!isFirebaseConfigured) {
      setErr('Layanan akun belum siap. Periksa konfigurasi aplikasi lalu jalankan ulang.');
      return;
    }
    const res = await loginWithGoogle();
    if (!res.ok) {
      setErr(res.error || 'Gagal masuk dengan Google. Silakan coba lagi.');
      return;
    }
    if ((res as { redirected?: boolean }).redirected) {
      setInfo('Mengalihkan ke Google untuk proses masuk...');
      return;
    }
    nav('/');
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-800 dark:text-slate-100 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white flex items-center justify-center shadow-sm flex-shrink-0"><ShieldCheck className="w-5 h-5" /></div>
          <div className="min-w-0">
            <div className="font-extrabold text-sm sm:text-base text-teal-800 dark:text-teal-300 tracking-wide truncate">KADER SIAGA TBC</div>
            <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 truncate">Edukasi Kader · Cegah & Kendalikan TBC</div>
          </div>
        </div>
        <button onClick={toggleTheme} className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-sm flex-shrink-0">
          {state.theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          <span className="hidden sm:inline">{state.theme === 'dark' ? 'Mode Siang' : 'Mode Malam'}</span>
        </button>
      </div>

      <main className="mx-auto w-full max-w-7xl px-4 pb-8 pt-2 sm:px-6 sm:pb-12 lg:flex lg:min-h-[calc(100vh-9rem)] lg:items-center">
        <div className="grid w-full gap-5 lg:grid-cols-2 lg:gap-7">
          <section className="relative flex min-w-0 flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-700 p-6 text-white shadow-xl sm:p-8 lg:p-10">
            <img
              src="/posters/poster-3.webp"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={(event) => {
                const image = event.currentTarget;
                const fallback = 'https://drive.google.com/uc?export=view&id=1cAZ4j3p-CS_4KuKCPf6TkVxJUlj6gMHa';
                if (image.src !== fallback) image.src = fallback;
              }}
              className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-[0.14] mix-blend-soft-light"
            />
            <img
              src="/images/login-kader.webp"
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={(event) => {
                const image = event.currentTarget;
                const fallback = 'https://drive.google.com/uc?export=view&id=1WyyTeurg1B8RNQFty0rLEMZpw_2BJM0B';
                if (image.src !== fallback) image.src = fallback;
              }}
              className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center opacity-[0.16] mix-blend-soft-light"
            />
            <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-teal-900/25 via-teal-800/10 to-cyan-900/25" />
            <div className="absolute -right-16 -top-16 z-0 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 z-0 h-48 w-48 rounded-full bg-cyan-200/10 blur-2xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full text-xs sm:text-sm mb-5 border border-white/20 backdrop-blur">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" /> <span className="truncate">Edukasi Kader TBC · Belajar Mudah & Praktis</span>
              </div>
              <p className="text-teal-100 font-semibold text-sm sm:text-base mb-2">Modul Edukasi Multimedia</p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight">KADER SIAGA <span className="text-teal-200">TBC</span></h1>
              <p className="mt-4 text-teal-50/95 text-sm sm:text-base lg:text-lg max-w-xl leading-relaxed">Ruang belajar kader untuk mengenal TBC, mencegah penularan, mendampingi pengobatan, dan melawan stigma dengan cara yang ramah dan mudah dipahami.</p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: BookOpen, t: '6 Modul Edukasi', d: 'Materi TBC lengkap, praktis, dan mudah dipahami kader.' },
                  { icon: Sparkles, t: 'Belajar Bertahap', d: 'Alur bab jelas dari pengenalan sampai evaluasi.' },
                  { icon: Stethoscope, t: 'Deteksi Dini & Rujukan', d: 'Kenali gejala, skrining, dan arahkan ke faskes resmi.' },
                  { icon: Users, t: 'PMO & Anti-Stigma', d: 'Dampingi pengobatan tuntas dengan empati.' },
                ].map((f) => { const I = f.icon; return (
                  <div key={f.t} className="bg-white/10 border border-white/15 rounded-2xl p-4 backdrop-blur-sm min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-white/15 flex items-center justify-center mb-3"><I className="w-5 h-5 text-teal-100" /></div>
                    <div className="font-semibold text-sm sm:text-base">{f.t}</div>
                    <div className="text-xs sm:text-sm text-teal-50/85 mt-1 leading-relaxed">{f.d}</div>
                  </div>
                ); })}
              </div>
            </div>

            <div className="relative z-10 mt-6 rounded-2xl border border-white/15 bg-slate-950/20 p-4">
              <div className="flex items-start gap-3">
                <HeartHandshake className="w-5 h-5 mt-0.5 text-teal-100 flex-shrink-0" />
                <div className="text-xs sm:text-sm text-teal-50/95 leading-relaxed min-w-0">
                  <p className="font-semibold text-white mb-1">Etika Kesehatan & Sumber Rujukan</p>
                  <p>Konten ini untuk edukasi kader, <span className="font-semibold">bukan pengganti diagnosis atau resep dokter</span>. Gunakan bahasa ramah, jaga privasi pasien, dan hindari stigma.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="flex min-w-0 flex-col justify-center rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:p-9">
            <div className="mb-6 space-y-3">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:border-teal-900 dark:bg-teal-950/40 dark:text-teal-300">Gerbang Masuk</span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white sm:text-3xl">Masuk ke Edukasi Kader</h2>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                Gunakan akun Google Anda untuk masuk. Progres belajar akan tersinkron aman ke akun Anda.
              </p>
            </div>

            {!isFirebaseConfigured && (
              <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-xs leading-relaxed text-amber-800 dark:border-amber-900 dark:bg-amber-950/30 dark:text-amber-100">
                Layanan akun belum siap. Periksa konfigurasi aplikasi lalu jalankan ulang.
              </div>
            )}

            <div className="space-y-4">
              <button
                type="button"
                onClick={handleGoogle}
                disabled={authBusy}
                className="group inline-flex min-h-[54px] w-full items-center justify-center gap-3 rounded-2xl border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:border-teal-300 hover:bg-teal-50/60 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:hover:border-teal-800 dark:hover:bg-slate-800"
              >
                <GoogleLogo className="h-5 w-5 flex-shrink-0" />
                <span>{authBusy ? 'Memproses masuk...' : 'Masuk dengan Google'}</span>
                {!authBusy && <ArrowRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-teal-600" />}
              </button>

              {err && <p className="rounded-2xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-sm text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300">{err}</p>}
              {info && <p className="rounded-2xl border border-sky-200 bg-sky-50 px-3 py-2.5 text-sm text-sky-700 dark:border-sky-900 dark:bg-sky-950/30 dark:text-sky-300">{info}</p>}

              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/70">
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">Akses akun Google</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  Nama dan foto profil Google Anda akan digunakan otomatis untuk personalisasi akun (jika tersedia). Progres modul dan kuis tersimpan aman per akun.
                </p>
              </div>
            </div>

            <p className="mt-5 text-[11px] leading-relaxed text-slate-400">
              Dengan masuk, Anda menyetujui penggunaan platform ini untuk kegiatan edukasi kader. Data profil, modul, dan progres kuis tersimpan secara terpisah per akun serta cache lokal perangkat.
            </p>
          </section>
        </div>
      </main>

      <footer className="py-5 px-4 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/40">
        KADER SIAGA TBC · Edukasi kader untuk pencegahan dan pengendalian TBC · Informasi bersifat edukatif
      </footer>
    </div>
  );
}
