import { useNavigate } from 'react-router-dom';
import { useApp, formatDuration, kaderLevel, learningStats, moduleProgressPercent, nextLearningStep } from '../store';
import { MODULES } from '../data/content';
import { Avatar } from '../components/Layout';
import PosterSlider from '../components/PosterSlider';
import {
  ArrowRight,
  Award,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  HeartPulse,
  Image as ImageIcon,
  Info,
  Lock,
  Sparkles,
  Target,
  TrendingUp,
  UserCircle,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

function StatTile({ icon: Icon, label, value, sub }: { icon: LucideIcon; label: string; value: string; sub: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-teal-700 shadow-sm dark:bg-slate-900 dark:text-teal-300"><Icon className="h-4 w-4" /></div>
      <div className="mt-3 text-[11px] font-medium text-slate-500 dark:text-slate-400">{label}</div>
      <div className="mt-1 text-xl font-extrabold text-slate-900 dark:text-white">{value}</div>
      <div className="mt-1 truncate text-[10px] text-slate-400 dark:text-slate-500" title={sub}>{sub}</div>
    </div>
  );
}

export default function Home() {
  const { state } = useApp();
  const nav = useNavigate();
  const p = state.session!.profile;
  const pct = state.progressPercent;
  const modulePct = moduleProgressPercent(state.moduleStatus);
  const level = kaderLevel(state);
  const stats = learningStats(state);
  const step = nextLearningStep(state);
  const last = MODULES.find((m) => m.id === state.lastModuleId) || MODULES[0];
  const [q1, q2] = stats.summaries;
  const firstName = p.name.trim().split(/\s+/)[0] || 'Kader';

  const nextTarget = pct === 100
    ? (stats.passed ? 'Semua pencapaian sudah terbuka. Pertahankan konsistensi Anda!' : 'Selesaikan kuis dengan skor minimal 70 untuk meraih Siaga TBC.')
    : pct < 30 ? 'Target berikutnya: Kader Berkembang (30% modul selesai).'
      : pct < 70 ? 'Target berikutnya: Kader Mahir (70% modul selesai).'
        : 'Target berikutnya: Siaga TBC (100% modul + kuis lulus).';

  const cards: { to: string; title: string; desc: string; action: string; icon: LucideIcon; tone: string }[] = [
    { to: step.to, title: 'Langkah Berikutnya', desc: step.detail, action: step.label, icon: Sparkles, tone: 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300' },
    { to: '/modul', title: 'Modul Pelatihan', desc: `${stats.completed} dari ${MODULES.length} bab selesai. Materi ringkas dan praktis untuk kader.`, action: 'Buka Modul', icon: BookOpen, tone: 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300' },
    { to: '/media', title: 'Pusat Media', desc: `${state.media.length} media edukasi pendukung untuk memperdalam pemahaman tiap bab.`, action: 'Lihat Media', icon: ImageIcon, tone: 'bg-sky-50 text-sky-700 dark:bg-sky-950/40 dark:text-sky-300' },
    { to: '/kuis', title: 'Kuis & Evaluasi', desc: `${stats.quizzes} kuis dikerjakan. Uji pemahaman dengan pembahasan setiap soal.`, action: 'Mulai Kuis', icon: Award, tone: 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300' },
    { to: '/profil', title: 'Profil Saya', desc: p.wilayah || 'Lengkapi wilayah tugas, kontak, dan catatan lapangan Anda.', action: 'Buka Profil', icon: UserCircle, tone: 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-300' },
    { to: '/tentang', title: 'Info & Etika', desc: 'Pedoman etika kader, batas peran, dan rujukan kesehatan yang aman.', action: 'Lihat Etika', icon: Info, tone: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300' },
    { to: '/panduan', title: 'Panduan & Glosarium TBC', desc: 'Istilah penting, alur rujukan, dan panduan praktis untuk pendampingan kader.', action: 'Buka Panduan', icon: BookMarked, tone: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300' },
    { to: '/modul/m6', title: 'Evaluasi Kesiapan', desc: `Bab 6: ${MODULES[5].title}. Ukur kesiapan sebelum terjun ke lapangan.`, action: 'Buka Bab 6', icon: ClipboardCheck, tone: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-300' },
  ];

  const milestones: { name: string; reached: boolean }[] = [
    { name: 'Kader Pemula', reached: true },
    { name: 'Kader Berkembang', reached: modulePct >= 30 },
    { name: 'Kader Mahir', reached: modulePct >= 70 },
    { name: 'Siaga TBC', reached: modulePct === 100 && stats.passed },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.85fr)]">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-teal-800 via-teal-700 to-cyan-700 p-6 text-white shadow-xl shadow-teal-900/10 sm:p-9">
          <div className="absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-cyan-200/10 blur-3xl" />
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
            className="pointer-events-none absolute inset-y-0 right-0 z-0 hidden w-full object-cover object-right opacity-[0.15] [-webkit-mask-image:linear-gradient(to_right,transparent,transparent_42%,black)] [mask-image:linear-gradient(to_right,transparent,transparent_42%,black)] md:block"
          />
          <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-teal-800/90 via-teal-800/35 to-transparent" />
          <img
            src="/images/dokter-kader-tbc.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 z-0 hidden w-[34%] max-w-[280px] object-contain opacity-[0.15] mix-blend-soft-light md:block"
          />
          <div className="relative z-10 flex h-full flex-col justify-between gap-8">
            <div className="relative z-10 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1.5 text-[11px] font-semibold sm:text-xs"><HeartPulse className="h-3.5 w-3.5 flex-shrink-0" /><span className="truncate">Dashboard Kader Edukasi TBC</span></span>
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-white/15 bg-teal-950/20 px-3 py-1.5 text-[11px] font-semibold sm:text-xs"><Sparkles className="h-3.5 w-3.5 flex-shrink-0" /><span className="truncate">Halo, {firstName}!</span></span>
              </div>
              <p className="mt-6 text-sm font-semibold text-teal-100">Edukasi & pendampingan TBC</p>
              <h1 className="mt-2 text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">KADER SIAGA <span className="text-teal-200">TBC</span></h1>
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-teal-50/95 sm:text-base">Kenali gejala, cegah penularan, dampingi pengobatan tuntas, dan lawan stigma Tuberkulosis dengan langkah yang tepat di komunitas Anda.</p>
              <div className="mt-5 flex flex-wrap gap-2 text-[11px] sm:text-xs">
                {['Edukasi', 'Deteksi dini', 'Skrining & rujukan', 'Investigasi kontak', 'Pendampingan PMO'].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-teal-50">{tag}</span>
                ))}
              </div>
            </div>
            <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-3">
                <button onClick={() => nav(step.to)} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-teal-800 shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-teal-50">
                  <BookOpen className="h-4 w-4" />Lanjut: {step.label}<ArrowRight className="h-4 w-4" />
                </button>
                <button onClick={() => nav('/modul')} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-white/25 bg-teal-950/25 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-950/40">
                  Lihat Modul
                </button>
              </div>
              <p className="relative z-10 max-w-xs text-xs text-teal-100/85 lg:max-w-[240px] lg:pr-2">Rekomendasi: {step.detail} · Modul terakhir: Bab {last.num}</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Ringkasan Akun</span>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">Progres Anda</h2>
            </div>
            <Avatar name={p.name} src={p.avatar} avatarType={p.avatarType} size={42} />
          </div>

          <div className="mt-5 flex items-center gap-5">
            <div
              className="relative flex h-28 w-28 flex-shrink-0 items-center justify-center rounded-full"
              style={{ background: `conic-gradient(#0d9488 ${pct * 3.6}deg, ${state.theme === 'dark' ? '#134e4a' : '#ccfbf1'} 0deg)` }}
            >
              <div className="absolute inset-2 flex flex-col items-center justify-center rounded-full bg-white dark:bg-slate-900">
                <span className="text-2xl font-extrabold text-teal-700 dark:text-teal-300">{pct}%</span>
                <span className="text-[10px] text-slate-400">selesai</span>
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-xs text-slate-500 dark:text-slate-400">Modul selesai</div>
              <div className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">{stats.completed}<span className="text-base font-semibold text-slate-400">/{MODULES.length}</span></div>
              <div className="mt-2 inline-flex max-w-full items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-700 dark:bg-teal-950/40 dark:text-teal-300"><Award className="h-3 w-3 flex-shrink-0" /><span className="truncate">{level}</span></div>
              <div className="mt-2 truncate text-[11px] text-slate-500 dark:text-slate-400" title={p.wilayah}>{p.wilayah || 'Wilayah belum diisi'}</div>
            </div>
          </div>

          <div className="mt-5 space-y-2">
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Skor terbaik Kuis 1</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">{q1.best ? `${q1.best.score}/100 · ${q1.attemptsUsed}/3` : 'Belum ada'}</span>
            </div>
            <div className="flex items-center justify-between gap-3 text-xs">
              <span className="text-slate-500 dark:text-slate-400">Skor terbaik Kuis 2</span>
              <span className="font-semibold text-slate-800 dark:text-slate-100">{q2.best ? `${q2.best.score}/100 · ${q2.attemptsUsed}/3` : 'Belum ada'}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500" style={{ width: `${pct}%` }} /></div>
          </div>

          <button onClick={() => nav('/profil')} className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-teal-200 bg-teal-50/60 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-100 dark:border-teal-900 dark:bg-teal-950/30 dark:text-teal-300 dark:hover:bg-teal-950/50">
            Lihat detail profil <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <PosterSlider />

      <section>
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Navigasi Cepat</span>
            <h2 className="mt-1 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">Akses Cepat Menu Utama</h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Semua fitur utama dalam satu tempat.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.to} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-teal-900">
                <div className="flex items-start justify-between gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.tone}`}><Icon className="h-5 w-5" /></div>
                  <ArrowRight className="h-4 w-4 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-teal-600 dark:text-slate-600" />
                </div>
                <h3 className="mt-4 font-bold text-slate-900 dark:text-white">{card.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{card.desc}</p>
                <button onClick={() => nav(card.to)} className="mt-4 inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-teal-200 hover:bg-teal-50 hover:text-teal-700 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-teal-950/30 dark:hover:text-teal-300">
                  {card.action} <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-2">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300"><Target className="h-3.5 w-3.5" />Pencapaian</span>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">Pencapaian Anda</h2>
            </div>
            <Sparkles className="h-5 w-5 text-teal-500" />
          </div>

          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-teal-100 bg-gradient-to-r from-teal-50 via-cyan-50 to-emerald-50 p-4 dark:border-teal-900 dark:from-teal-950/40 dark:via-slate-900 dark:to-cyan-950/20 sm:flex-row sm:items-center">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white text-teal-700 shadow-sm dark:bg-slate-900 dark:text-teal-300"><Award className="h-6 w-6" /></div>
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Level kader saat ini</div>
              <div className="text-xl font-extrabold text-teal-800 dark:text-teal-200">{level}</div>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{nextTarget}</p>
            </div>
          </div>

          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500" style={{ width: `${pct}%` }} /></div>
          <div className="mt-1 flex justify-between text-[10px] text-slate-400"><span>0%</span><span>100%</span></div>

          <div className="mt-5 grid grid-cols-2 gap-2">
            {milestones.map((m) => (
              <div key={m.name} className={`flex items-center gap-2.5 rounded-xl border p-3 ${m.reached ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-900 dark:bg-emerald-950/25' : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/40'}`}>
                {m.reached ? <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-emerald-600 dark:text-emerald-400" /> : <Lock className="h-4 w-4 flex-shrink-0 text-slate-400" />}
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100">{m.name}</div>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400">{m.reached ? 'Tercapai' : 'Terkunci'}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Ringkasan Aktivitas</span>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">Statistik Belajar</h2>
            </div>
            <TrendingUp className="h-5 w-5 text-teal-500" />
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <StatTile icon={BookOpen} label="Modul selesai" value={`${stats.completed}/${MODULES.length}`} sub={`${stats.ongoing} sedang dipelajari`} />
            <StatTile icon={Award} label="Kuis dikerjakan" value={String(stats.quizzes)} sub={`Kuis 1 ${q1.attemptsUsed}/3 · Kuis 2 ${q2.attemptsUsed}/3`} />
            <StatTile icon={TrendingUp} label="Aktivitas tercatat" value={String(stats.activities)} sub={`${stats.notes} catatan modul`} />
            <StatTile icon={Clock} label="Durasi kuis" value={formatDuration(stats.totalQuizSeconds)} sub={stats.quizzes ? `${stats.quizzes} percobaan tercatat` : 'Belum ada pengerjaan'} />
          </div>

          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:bg-slate-800/40 dark:text-slate-300">
            Persentase dihitung dari 70% progres modul dan 30% penyelesaian kuis. Angka diperbarui otomatis saat status modul berubah atau kuis dikumpulkan, lalu disimpan ke akun Anda. Durasi kuis dihitung sejak tombol mulai ditekan.
          </div>
        </div>
      </section>
    </div>
  );
}
