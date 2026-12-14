import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../store';
import { ArrowRight, BookOpen, ClipboardCheck, Focus, HeartPulse, Hospital, Info, ListChecks, Pill, Search, Stethoscope, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type GlossaryItem = {
  term: string;
  full: string;
  description: string;
  icon: LucideIcon;
  category: 'Dasar' | 'Lapangan' | 'Pengobatan';
  moduleId: string;
};

const glossary: GlossaryItem[] = [
  { term: 'TOSS TBC', full: 'Temukan, Obati Sampai Sembuh', description: 'Gerakan pengendalian TBC: menemukan gejala di masyarakat, mengobati dengan tepat, dan memantau pengobatan hingga sembuh untuk memutus rantai penularan.', icon: Search, category: 'Dasar', moduleId: 'm1' },
  { term: 'PMO', full: 'Pengawas Menelan Obat', description: 'Orang terpercaya (keluarga/kader) yang mengingatkan jadwal, menyemangati pasien, dan melaporkan kendala/efek samping ke petugas kesehatan. PMO tidak mengubah dosis obat.', icon: Users, category: 'Pengobatan', moduleId: 'm5' },
  { term: 'OAT', full: 'Obat Anti Tuberkulosis', description: 'Obat yang digunakan untuk mengobati TBC sesuai resep dan jadwal tenaga kesehatan. Diminum secara teratur dan tuntas agar tidak muncul resistansi.', icon: Pill, category: 'Pengobatan', moduleId: 'm5' },
  { term: 'Investigasi Kontak', full: 'Penelusuran kontak erat', description: 'Kegiatan mencari dan menykrining orang yang tinggal serumah atau memiliki kontak erat dengan pasien TBC terkonfirmasi, dengan izin dan kerahasiaan.', icon: Stethoscope, category: 'Lapangan', moduleId: 'm4' },
  { term: 'TCM', full: 'Tes Cepat Molekuler', description: 'Pemeriksaan dahak di fasilitas kesehatan untuk mendeteksi bakteri TBC dan melihat kemungkinan resistansi obat sesuai indikasi petugas.', icon: ClipboardCheck, category: 'Lapangan', moduleId: 'm2' },
  { term: 'TB-RO', full: 'Tuberkulosis Resistan Obat', description: 'Kondisi ketika bakteri TBC tidak lagi responsif terhadap obat biasa, Biasanya karena pengobatan tidak teratur atau putus obat.', icon: HeartPulse, category: 'Pengobatan', moduleId: 'm5' },
  { term: 'Terduga TBC', full: 'Warga dengan gejala curiga', description: 'Seseorang yang memiliki gejala seperti batuk 2 minggu atau lebih, demam lama, keringat malam, atau berat badan turun; statusnya masih perlu pemeriksaan medis.', icon: Search, category: 'Lapangan', moduleId: 'm2' },
  { term: 'Skrining', full: 'Penapisan awal', description: 'Langkah sederhana untuk menemukan gejala atau faktor risiko TBC di komunitas. Hasil skrining bukan diagnosis; tindak lanjutnya tetap rujukan ke fasilitas kesehatan.', icon: ListChecks, category: 'Lapangan', moduleId: 'm3' },
];

const statusLabel: Record<string, string> = { belum: 'Belum dipelajari', sedang: 'Sedang dipelajari', selesai: 'Selesai' };
const statusBadge: Record<string, string> = {
  belum: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  sedang: 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
  selesai: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
};

const steps = [
  { title: 'Edukasi & etika batuk', detail: 'Sampaikan informasi sederhana, ajak tutup mulut saat batuk, jaga ventilasi, dan hindari stigma.' },
  { title: 'Tanya gejala', detail: 'Tanyakan dengan sopan tentang batuk lebih dari 2 minggu, demam, keringat malam, dan penurunan berat badan.' },
  { title: 'Catat secara rahasia', detail: 'Simpan nama/inisial, usia, area, gejala, dan tindak lanjut. Jangan sebarkan ke grup warga.' },
  { title: 'Rujuk ke Puskesmas', detail: 'Dorong dan dampingi warga bergejala memeriksa diri ke Puskesmas atau fasilitas kesehatan terdekat.' },
  { title: 'Dampingi pemeriksaan', detail: 'Pemeriksaan dapat meliputi dahak/TCM dan rontgen dada sesuai keputusan tenaga kesehatan.' },
  { title: 'Dukung pengobatan tuntas', detail: 'Bersama PMO, ingatkan jadwal OAT dan kontrol. Jangan menghentikan obat tanpa arahan petugas.' },
];

export default function Glosarium() {
  const nav = useNavigate();
  const { state, quizFocus } = useApp();
  const [q, setQ] = useState('');
  const [tab, setTab] = useState<'Semua' | GlossaryItem['category']>('Semua');
  const filtered = useMemo(() => glossary.filter((item) => {
    if (tab !== 'Semua' && item.category !== tab) return false;
    if (!q) return true;
    const hay = `${item.term} ${item.full} ${item.description}`.toLowerCase();
    return hay.includes(q.toLowerCase());
  }), [q, tab]);

  useEffect(() => {
    if (quizFocus) {
      setQ('');
      setTab('Semua');
    }
  }, [quizFocus]);

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Rujukan Cepat Kader</span>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">Panduan & Glosarium TBC</h1>
        <p className="mt-1 max-w-3xl text-slate-500 dark:text-slate-400">Istilah penting dan alur pendampingan kader agar edukasi, skrining, dan rujukan berjalan konsisten, aman, serta anti-stigma.</p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-teal-200 bg-teal-50/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-teal-900 dark:bg-teal-950/30">
        <div className="flex min-w-0 items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-teal-700 dark:text-teal-300" />
          <p className="text-sm leading-relaxed text-teal-900/90 dark:text-teal-100/90">Glosarium ini untuk edukasi kader. Diagnosis, resep obat, dan keputusan pengobatan tetap berada di tangan dokter serta petugas kesehatan di fasilitas resmi.</p>
        </div>
        <span className="inline-flex flex-shrink-0 items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[11px] font-semibold text-teal-700 dark:bg-slate-900/60 dark:text-teal-300">Rujukan: Kemenkes RI & WHO</span>
      </div>

      <section>
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Istilah Utama</span>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">Glosarium Kader</h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Menampilkan {filtered.length} dari {glossary.length} istilah yang sering digunakan di lapangan.</p>
          </div>
          {quizFocus ? (
            <div className="flex items-center gap-2.5 rounded-xl border border-teal-200 bg-teal-50/80 px-3 py-2 text-xs font-semibold text-teal-800 dark:border-teal-900 dark:bg-teal-950/30 dark:text-teal-200">
              <Focus className="h-4 w-4 flex-shrink-0" />Filter glosarium dinonaktifkan saat sesi kuis aktif.
            </div>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="flex flex-wrap gap-1.5">
                {(['Semua', 'Dasar', 'Lapangan', 'Pengobatan'] as const).map((t) => (
                  <button key={t} onClick={() => setTab(t)} className={`min-h-[36px] rounded-xl px-3 text-xs font-semibold ${tab === t ? 'bg-teal-600 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'}`}>{t}</button>
                ))}
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari istilah..." className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 text-xs sm:w-52 dark:border-slate-700 dark:bg-slate-950" />
              </div>
            </div>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {filtered.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.term} className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300"><Icon className="h-5 w-5" /></div>
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    <span className="rounded-full bg-slate-100 px-2 py-1 text-[10px] font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">{item.category}</span>
                    <span className={`rounded-full px-2 py-1 text-[10px] font-semibold ${statusBadge[state.moduleStatus[item.moduleId]]}`}>{statusLabel[state.moduleStatus[item.moduleId]]}</span>
                  </div>
                </div>
                <div className="mt-3 text-base font-extrabold text-slate-900 dark:text-white">{item.term}</div>
                <div className="mt-0.5 text-[11px] font-semibold text-teal-700 dark:text-teal-300">{item.full}</div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">{item.description}</p>
              </div>
            );
          })}
          {filtered.length === 0 && <div className="col-span-full rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">Tidak ada istilah yang cocok dengan filter ini.</div>}
        </div>
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300"><ListChecks className="h-3.5 w-3.5" />Alur Lapangan</span>
              <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white">Edukasi & Rujukan ke Puskesmas</h2>
            </div>
            <Hospital className="h-5 w-5 text-teal-500" />
          </div>
          <ol className="mt-5 space-y-3">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-teal-600 text-sm font-bold text-white">{i + 1}</span>
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{step.title}</div>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-white">Peran kader: boleh vs tidak boleh</h3>
            <div className="mt-3 space-y-2 text-sm">
              <p className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/25 dark:text-emerald-100"><span className="font-semibold">Boleh:</span> edukasi, skrining awal, pencatatan rahasia, pendampingan rujukan, dan dukungan PMO.</p>
              <p className="rounded-xl border border-rose-200 bg-rose-50/70 p-3 text-rose-900 dark:border-rose-900 dark:bg-rose-950/25 dark:text-rose-100"><span className="font-semibold">Tidak boleh:</span> menetapkan diagnosis, mengganti dosis OAT, menghentikan obat, atau membuka data pasien tanpa izin.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 p-5 dark:border-teal-900 dark:from-teal-950/40 dark:via-slate-900 dark:to-cyan-950/20">
            <h3 className="font-semibold text-teal-900 dark:text-teal-100">Lanjut belajar</h3>
            <p className="mt-1 text-xs leading-relaxed text-teal-900/80 dark:text-teal-100/80">Gunakan modul dan kuis untuk memperkuat pemahaman setelah membaca panduan ini.</p>
            <div className="mt-4 grid gap-2">
              <button onClick={() => nav('/modul')} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700"><BookOpen className="h-4 w-4" />Buka Modul Pelatihan<ArrowRight className="h-4 w-4" /></button>
              <button onClick={() => nav('/kuis')} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-teal-300 bg-white/80 px-4 text-sm font-semibold text-teal-700 hover:bg-white dark:border-teal-800 dark:bg-slate-900/60 dark:text-teal-200"><ClipboardCheck className="h-4 w-4" />Buka Kuis & Evaluasi<ArrowRight className="h-4 w-4" /></button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
