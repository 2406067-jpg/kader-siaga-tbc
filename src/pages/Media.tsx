import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../store';
import { MODULES } from '../data/content';
import type { MediaItem } from '../types';
import { MediaDisplay, PlaceholderMedia } from '../components/MediaDisplay';
import { ImagePlus, Film, Volume2, Search, Filter, Focus, Info } from 'lucide-react';

type Tab = 'video' | 'gambar' | 'audio';
const statusLabel: Record<string, string> = { belum: 'Belum dipelajari', sedang: 'Sedang dipelajari', selesai: 'Selesai' };
const statusBadge: Record<string, string> = {
  belum: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300',
  sedang: 'bg-amber-100 text-amber-800 dark:bg-amber-950/50 dark:text-amber-300',
  selesai: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300',
};
function tabOf(t: MediaItem['type']): Tab { return t === 'video' ? 'video' : t === 'audio' ? 'audio' : 'gambar'; }

export default function Media() {
  const { state, quizFocus } = useApp();
  const [sp, setSp] = useSearchParams();
  const initTab = (sp.get('tab') as Tab) || 'video';
  const initMod = sp.get('module') || 'all';
  const [tab, setTab] = useState<Tab>(initTab === 'gambar' || initTab === 'audio' ? initTab : 'video');
  const [mod, setMod] = useState(initMod);
  const [q, setQ] = useState('');

  useEffect(() => {
    const t = sp.get('tab') as Tab;
    const m = sp.get('module');
    if (t === 'video' || t === 'gambar' || t === 'audio') setTab(t);
    if (m) setMod(m);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { if (quizFocus) setQ(''); }, [quizFocus]);

  const items = useMemo(() => state.media.filter((m) => {
    if (tabOf(m.type) !== tab) return false;
    if (mod !== 'all' && m.moduleId !== mod) return false;
    if (q && !`${m.title} ${m.description} ${m.attribution}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  }), [state.media, tab, mod, q]);

  const modName = (id: string) => id === 'umum' ? 'Umum / Beranda' : (MODULES.find((m) => m.id === id)?.title || id);

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold tracking-wider text-teal-700 dark:text-teal-300 uppercase">Materi Pendukung</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">Pusat Media Edukasi</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-3xl">Kumpulan media pendukung pembelajaran TBC (video, gambar/infografis, dan audio). Media dikelola melalui kode/proyek agar tampilan tetap konsisten.</p>
      </div>

      <div className="p-4 rounded-2xl bg-teal-50 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900 flex gap-3">
        <Info className="w-5 h-5 text-teal-700 dark:text-teal-300 flex-shrink-0 mt-0.5" />
        <p className="text-sm text-teal-900/90 dark:text-teal-100/90 leading-relaxed">Halaman ini untuk menampilkan materi media. Penambahan atau penggantian aset gambar/media dilakukan manual lewat kode dan folder <span className="font-semibold">src/assets/</span> (tanpa kontrol upload di web).</p>
      </div>

      {quizFocus ? (
        <div className="flex items-center gap-2.5 rounded-2xl border border-teal-200 bg-teal-50/80 p-4 text-sm font-semibold text-teal-800 dark:border-teal-900 dark:bg-teal-950/30 dark:text-teal-200">
          <Focus className="h-4 w-4 flex-shrink-0" />Pencarian dan filter media dinonaktifkan saat sesi kuis aktif.
        </div>
      ) : (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col md:flex-row gap-3 md:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {([['video', 'Video', Film], ['gambar', 'Gambar/Infografis', ImagePlus], ['audio', 'Audio/Narasi', Volume2]] as const).map(([k, label, Icon]) => (
            <button key={k} onClick={() => { setTab(k); setSp({ tab: k, module: mod }); }} className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border ${tab === k ? 'bg-teal-600 text-white border-teal-600' : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'}`}>
              <Icon className="w-4 h-4" />{label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Cari judul/keterangan..." className="pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm w-full sm:w-56" />
          </div>
          <div className="relative">
            <Filter className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <select value={mod} onChange={(e) => { setMod(e.target.value); setSp({ tab, module: e.target.value }); }} className="pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm">
              <option value="all">Semua Bab</option>
              <option value="umum">Umum / Beranda</option>
              {MODULES.map((m) => <option key={m.id} value={m.id}>Bab {m.num}: {m.title}</option>)}
            </select>
          </div>
        </div>
      </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {items.map((item) => (
          <div key={item.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden flex flex-col">
            <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">{item.title}</div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400">{modName(item.moduleId)} · {item.type}</div>
              </div>
              <div className="flex flex-shrink-0 flex-wrap items-center justify-end gap-1.5">
                {item.moduleId !== 'umum' && <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${statusBadge[state.moduleStatus[item.moduleId]]}`}>{statusLabel[state.moduleStatus[item.moduleId]]}</span>}
                <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${item.source ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300'}`}>{item.source ? 'Tersedia' : 'Belum ada'}</span>
              </div>
            </div>
            <div className="p-3">
              <div className="rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 min-h-[180px] flex items-center justify-center">
                {item.source ? <MediaDisplay item={item} className="max-h-[260px]" /> : <PlaceholderMedia item={item} />}
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-3 line-clamp-2">{item.description}</p>
              <p className="text-[11px] text-slate-400 mt-1 truncate">Sumber: {item.attribution || '-'}</p>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="col-span-full p-8 text-center text-slate-500 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">Tidak ada media untuk filter ini.</div>}
      </div>
    </div>
  );
}
