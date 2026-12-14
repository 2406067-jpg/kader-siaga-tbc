import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useApp } from '../store';
import { MODULES } from '../data/content';
import { MediaDisplay } from '../components/MediaDisplay';
import { BookOpen, CheckCircle2, ChevronRight, Clock, Circle, Target, Lightbulb, ArrowLeft, ArrowRight, Focus, Search, X } from 'lucide-react';
import imgM1 from '../assets/01_pengenalan_tbc.webp';
import imgM2 from '../assets/02_deteksi_dini_tbc.webp';
import imgM3 from '../assets/03_skrining_tbc.webp';
import imgM4 from '../assets/04_investigasi_kontak_tbc.webp';
import imgM5 from '../assets/05_materi_akses_layanan_tbc.webp';
import imgM6 from '../assets/06_hasil_evaluasi_tbc.webp';

const moduleImages: Record<string, string> = {
  m1: imgM1,
  m2: imgM2,
  m3: imgM3,
  m4: imgM4,
  m5: imgM5,
  m6: imgM6,
};

const statusLabel: Record<string, string> = { belum: 'Belum dibaca', sedang: 'Sedang dipelajari', selesai: 'Selesai' };
const statusBadge: Record<string, string> = {
  belum: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  sedang: 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
  selesai: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
};

export default function Modul() {
  const { id } = useParams();
  const nav = useNavigate();
  const { state, quizFocus, markModuleOpened, setModuleStatus, setModuleNote } = useApp();
  const selected = useMemo(() => MODULES.find(m => m.id === id) || (id ? null : MODULES[0]), [id]);
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState<'semua' | 'belum' | 'sedang' | 'selesai'>('semua');
  const filteredModules = useMemo(() => MODULES.filter((m) => {
    if (statusFilter !== 'semua' && state.moduleStatus[m.id] !== statusFilter) return false;
    if (!q) return true;
    return `${m.num} ${m.title} ${m.subtitle} ${m.summary} ${m.keyMessage}`.toLowerCase().includes(q.toLowerCase());
  }), [q, statusFilter, state.moduleStatus]);

  useEffect(() => { if (selected) markModuleOpened(selected.id); }, [selected?.id]);
  useEffect(() => {
    if (quizFocus) {
      setQ('');
      setStatusFilter('semua');
    }
  }, [quizFocus]);

  // list view when no valid id
  if (!id) {
    return (
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold tracking-wider text-teal-700 dark:text-teal-300 uppercase">Kurikulum Kader</span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">Modul Pelatihan TBC</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">6 bab materi praktis untuk kader: pengenalan, deteksi dini, skrining, investigasi kontak, akses layanan, dan evaluasi. Bahasa ramah, anti-stigma, dan berorientasi aksi.</p>
          </div>
        </div>
        {quizFocus ? (
          <div className="flex items-center gap-2.5 rounded-2xl border border-teal-200 bg-teal-50/80 px-4 py-3 text-sm font-semibold text-teal-800 dark:border-teal-900 dark:bg-teal-950/30 dark:text-teal-200">
            <Focus className="h-4 w-4 flex-shrink-0" />Pencarian dan filter modul dinonaktifkan saat sesi kuis aktif.
          </div>
        ) : (
          <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {([['semua','Semua'],['belum','Belum'],['sedang','Sedang'],['selesai','Selesai']] as const).map(([k,label]) => (
                <button key={k} onClick={() => setStatusFilter(k)} className={`min-h-[38px] rounded-xl px-3 text-xs font-semibold ${statusFilter === k ? 'bg-teal-600 text-white' : 'border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800'}`}>{label}</button>
              ))}
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari bab atau topik..." className="h-10 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-9 text-sm md:w-64 dark:border-slate-700 dark:bg-slate-950" />
              {q && <button onClick={() => setQ('')} className="absolute right-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Hapus pencarian"><X className="h-3.5 w-3.5" /></button>}
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredModules.map((m) => {
            const s = state.moduleStatus[m.id];
            const cover = moduleImages[m.id];
            return (
              <button key={m.id} onClick={() => nav(`/modul/${m.id}`)} className="group text-left bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 hover:shadow-md hover:border-teal-200 dark:hover:border-teal-800 transition-all flex flex-col h-full">
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-700 dark:text-teal-300 flex items-center justify-center font-bold flex-shrink-0">{m.num}</div>
                  <span className={`text-[11px] px-2.5 py-1 rounded-full font-semibold ${statusBadge[s]}`}>{statusLabel[s]}</span>
                </div>
                {cover && (
                  <div className="mb-4 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                    <img
                      src={cover}
                      alt={`Gambar materi Bab ${m.num}: ${m.title}`}
                      loading="lazy"
                      className="block w-full h-auto object-contain bg-white dark:bg-slate-900 transition-transform duration-200 group-hover:scale-[1.01]"
                    />
                  </div>
                )}
                <h3 className="font-bold text-slate-900 dark:text-white">Bab {m.num}: {m.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{m.subtitle}</p>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 line-clamp-2">{m.summary}</p>
                <div className="mt-4 flex items-center text-teal-700 dark:text-teal-300 text-sm font-semibold">Buka materi <ChevronRight className="w-4 h-4 ml-1" /></div>
              </button>
            );
          })}
        </div>
        {filteredModules.length === 0 && <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:bg-slate-900">Tidak ada modul yang cocok dengan filter ini.</div>}
      </div>
    );
  }

  if (!selected) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center">
        <p className="text-slate-600 dark:text-slate-300">Modul tidak ditemukan.</p>
        <button onClick={()=>nav('/modul')} className="mt-4 px-4 py-2 rounded-lg bg-teal-600 text-white">Kembali ke daftar modul</button>
      </div>
    );
  }

  const idx = MODULES.findIndex(m => m.id === selected.id);
  const prev = MODULES[idx - 1];
  const next = MODULES[idx + 1];
  const s = state.moduleStatus[selected.id];
  const video = state.media.find(m => m.id === selected.defaultVideoId) || state.media.find(m => m.moduleId === selected.id && m.type === 'video');
  const image = state.media.find(m => m.id === selected.defaultImageId) || state.media.find(m => m.moduleId === selected.id && m.type !== 'video' && m.type !== 'audio');
  const note = state.moduleNotes[selected.id] || '';

  const setStatus = (val: 'belum'|'sedang'|'selesai') => setModuleStatus(selected.id, val);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
        <button onClick={()=>nav('/modul')} className="hover:text-teal-700 dark:hover:text-teal-300 inline-flex items-center gap-1"><ArrowLeft className="w-4 h-4" />Daftar Modul</button>
        <span>/</span><span className="text-slate-700 dark:text-slate-200 font-medium">Bab {selected.num}: {selected.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6">
        <aside className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 h-fit lg:sticky lg:top-24 min-w-0">
          <h2 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2"><BookOpen className="w-4 h-4 text-teal-600" />Daftar Bab</h2>
          <div className="space-y-1">
            {MODULES.map(m => {
              const active = m.id === selected.id;
              const st = state.moduleStatus[m.id];
              return (
                <button key={m.id} onClick={()=>nav(`/modul/${m.id}`)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left text-sm ${active ? 'bg-teal-600 text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold flex-shrink-0 ${active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>{m.num}</span>
                  <span className="flex-1 truncate">{m.title}</span>
                  {st === 'selesai' && <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${active?'text-white':'text-emerald-500'}`} />}
                  {st === 'sedang' && !active && <Clock className="w-4 h-4 flex-shrink-0 text-amber-500" />}
                  {st === 'belum' && !active && <Circle className="w-4 h-4 flex-shrink-0 text-slate-300 dark:text-slate-600" />}
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Status bab ini:</p>
            <div className="flex flex-wrap gap-2">
              {(['belum','sedang','selesai'] as const).map(v => (
                <button key={v} onClick={()=>setStatus(v)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${s===v ? 'bg-teal-600 text-white border-teal-600' : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>{statusLabel[v]}</button>
              ))}
            </div>
          </div>
        </aside>

        <article className="space-y-5 min-w-0">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-wider text-teal-700 dark:text-teal-300 uppercase bg-teal-50 dark:bg-teal-950/40 px-3 py-1 rounded-full">Materi {selected.num} dari 6</span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-3">Bab {selected.num}: {selected.title}</h1>
                <p className="text-slate-600 dark:text-slate-300 mt-2 text-base">{selected.subtitle}</p>
              </div>
              <span className={`text-xs px-3 py-1.5 rounded-full font-semibold ${statusBadge[s]}`}>{statusLabel[s]}</span>
            </div>
            <p className="mt-4 text-slate-700 dark:text-slate-200 leading-relaxed">{selected.summary}</p>
            <div className="mt-5 p-4 rounded-xl bg-teal-50 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900">
              <div className="flex items-center gap-2 font-semibold text-teal-800 dark:text-teal-200 mb-2"><Target className="w-4 h-4" />Tujuan Pembelajaran</div>
              <ul className="space-y-1.5">
                {selected.objectives.map((o,i)=>(<li key={i} className="text-sm text-slate-700 dark:text-slate-200 flex gap-2"><span className="text-teal-600 mt-0.5">•</span><span>{o}</span></li>))}
              </ul>
            </div>
          </div>

          {/* media slots */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 min-w-0 h-full flex flex-col">
              <div className="mb-3 min-h-[28px] flex items-start">
                <h3 className="font-semibold text-slate-900 dark:text-white">Video Materi</h3>
              </div>
              <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 min-h-[220px] sm:min-h-[280px] lg:min-h-[340px] flex items-center justify-center">
                {video ? (video.source ? <MediaDisplay item={video} className="w-full h-full max-h-[420px] object-contain" /> : <div className="w-full h-full flex items-center justify-center px-4 text-sm text-slate-500 text-center">Video materi belum tersedia.</div>) : <div className="w-full h-full flex items-center justify-center px-4 text-sm text-slate-500 text-center">Video materi belum tersedia.</div>}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 min-w-0 h-full flex flex-col">
              <div className="mb-3 min-h-[28px] flex items-start">
                <h3 className="font-semibold text-slate-900 dark:text-white">Gambar / Infografis</h3>
              </div>
              <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 min-h-[220px] sm:min-h-[280px] lg:min-h-[340px] flex items-center justify-center">
                {image?.source ? (
                  <MediaDisplay item={image} className="w-full h-auto max-h-[420px] object-contain" />
                ) : moduleImages[selected.id] ? (
                  <img
                    src={moduleImages[selected.id]}
                    alt={`Infografis Bab ${selected.num}: ${selected.title}`}
                    className="block w-full h-auto max-h-[420px] object-contain bg-white dark:bg-slate-900"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center px-4 text-sm text-slate-500 text-center">Infografis belum tersedia.</div>
                )}
              </div>
            </div>
          </div>

          {/* content sections */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-7 space-y-6">
            {selected.sections.map((sec, i) => (
              <section key={i}>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">{sec.heading}</h3>
                <ul className="space-y-2.5">
                  {sec.points.map((pt, j) => (
                    <li key={j} className="flex gap-3 text-slate-700 dark:text-slate-200 leading-relaxed">
                      <span className="mt-1.5 w-2 h-2 rounded-full bg-teal-500 flex-shrink-0" />
                      <span className="text-sm sm:text-[15px]">{pt}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-100 dark:border-amber-900">
              <div className="flex items-center gap-2 font-semibold text-amber-800 dark:text-amber-200 mb-1"><Lightbulb className="w-4 h-4" />Pesan Kunci untuk Kader</div>
              <p className="text-sm text-amber-900/90 dark:text-amber-100/90 leading-relaxed">{selected.keyMessage}</p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5">
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Catatan / Refleksi Kader (pribadi)</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">Tulis poin penting yang ingin Anda praktikkan di lapangan. Tersimpan otomatis ke akun Anda di dokumen Firestore pengguna.</p>
            <textarea value={note} onChange={e=>setModuleNote(selected.id, e.target.value)} rows={4} className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm" placeholder="Contoh: Saya akan menanyakan riwayat batuk >= 2 minggu saat kunjungan posyandu..." />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <button disabled={!prev} onClick={()=>prev && nav(`/modul/${prev.id}`)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed">
              <ArrowLeft className="w-4 h-4" /> {prev ? `Bab ${prev.num}: ${prev.title}` : 'Sebelumnya'}
            </button>
            <div className="flex gap-2">
              {s !== 'selesai' && <button onClick={()=>setStatus('selesai')} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"><CheckCircle2 className="w-4 h-4" />Tandai Selesai</button>}
              <button onClick={()=> next ? nav(`/modul/${next.id}`) : nav('/kuis')} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold">
                {next ? `Lanjut Bab ${next.num}` : 'Ke Kuis Evaluasi'} <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}






