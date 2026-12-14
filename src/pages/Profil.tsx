import { useEffect, useState } from 'react';
import { useApp, formatDate, formatDuration, quizSummary, learningStats } from '../store';
import { MODULES, QUIZZES } from '../data/content';
import { Save, RotateCcw, CheckCircle2, Clock, Circle, Award, Info, Lock } from 'lucide-react';
import { Avatar } from '../components/Layout';

export default function Profil() {
  const { state, saving, updateProfile, updateQuickNote, resetProgress } = useApp();
  const p = state.session!.profile;
  const [form, setForm] = useState({ ...p });
  const [msg, setMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [note, setNote] = useState(state.quickNote);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      name: p.name,
      email: p.email,
      role: p.role,
      avatar: p.avatar,
      avatarType: p.avatarType,
      wilayah: prev.wilayah === '' && p.wilayah ? p.wilayah : (prev.wilayah || p.wilayah),
      kontak: prev.kontak === '' && p.kontak ? p.kontak : (prev.kontak || p.kontak),
      bio: prev.bio === '' && p.bio ? p.bio : (prev.bio || p.bio),
    }));
  }, [p.avatar, p.avatarType, p.email, p.name, p.role, p.wilayah, p.kontak, p.bio]);
  useEffect(() => { setNote(state.quickNote); }, [state.quickNote]);
  const pct = state.progressPercent;
  const done = MODULES.filter((m) => state.moduleStatus[m.id] === 'selesai').length;
  const passed = learningStats(state).passed;
  const quizSummaries = QUIZZES.map((q) => quizSummary(state, q.id));

  const flash = (type: 'ok' | 'err', text: string) => {
    setMsg({ type, text });
    window.clearTimeout((flash as any)._t);
    (flash as any)._t = window.setTimeout(() => setMsg(null), 3200);
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    const wilayah = form.wilayah.trim();
    const kontak = form.kontak.trim();
    const bio = form.bio.trim();
    updateProfile({ wilayah, kontak, bio });
    setForm((f) => ({ ...f, wilayah, kontak, bio, name: p.name, email: p.email, role: 'Kader Edukasi TBC' }));
    flash('ok', 'Profil berhasil disimpan.');
  };

  const statusPill = (id: string) => {
    const s = state.moduleStatus[id];
    if (s === 'selesai') return <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex-shrink-0"><CheckCircle2 className="w-3.5 h-3.5" />Selesai</span>;
    if (s === 'sedang') return <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700 dark:text-amber-300 flex-shrink-0"><Clock className="w-3.5 h-3.5" />Sedang</span>;
    return <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 flex-shrink-0"><Circle className="w-3.5 h-3.5" />Belum</span>;
  };

  const cardClass = 'flex h-full min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6';
  const actionButtonClass = 'inline-flex h-11 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60';

  return (
    <div className="space-y-6 overflow-x-hidden">
      <div className="min-w-0">
        <span className="text-xs font-bold tracking-wider text-teal-700 dark:text-teal-300 uppercase">Akun Kader</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">Profil Saya</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-1">Kelola identitas kader edukasi dan pantau progres belajar Anda.</p>
      </div>

      {msg && (
        <div className={`p-3 rounded-xl border text-sm break-words ${msg.type === 'ok' ? 'bg-teal-50 dark:bg-teal-950/40 border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-200' : 'bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900 text-rose-700 dark:text-rose-300'}`}>
          {msg.text}
        </div>
      )}

      <div className="grid grid-cols-1 items-stretch auto-rows-fr gap-6 lg:grid-cols-[340px_minmax(0,1fr)]">
        <section className={cardClass}>
          <div className="flex flex-col items-center text-center min-w-0">
            <div className="p-1 rounded-full bg-gradient-to-br from-teal-400 to-cyan-500">
              <Avatar name={p.name} src={p.avatar} avatarType={p.avatarType} size={104} />
            </div>
            <h2 className="mt-4 font-bold text-lg text-slate-900 dark:text-white break-words w-full">{p.name || 'Nama Kader'}</h2>
            <p className="text-sm text-teal-700 dark:text-teal-300 font-medium break-words w-full">Kader Edukasi TBC</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 break-words w-full">{form.wilayah || 'Wilayah belum diisi'}</p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 break-words w-full">{p.email || 'email@gmail.com'}</p>
          </div>
          <div className="mt-auto pt-5">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex gap-2.5">
              <Info className="w-4 h-4 text-teal-600 dark:text-teal-300 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Nama, email, dan foto profil mengikuti akun Google yang sedang login. Foto/avatar tidak diubah dari form ini.
              </p>
            </div>
          </div>
        </section>

        <form onSubmit={save} className={cardClass}>
          <h3 className="font-semibold text-slate-900 dark:text-white mb-1">Edit Profil Kader</h3>
          <p className="mb-4 flex items-start gap-1.5 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            <Lock className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-teal-600 dark:text-teal-300" />
            Nama dan email diambil otomatis dari akun Google yang sedang login, sehingga tidak dapat diubah dari form ini.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block min-w-0"><span className="text-sm font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">Nama Lengkap <Lock className="w-3 h-3 text-slate-400" /></span><input readOnly value={form.name} className="mt-1.5 w-full px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 cursor-not-allowed min-h-[44px]" placeholder="Nama kader" /></label>
            <label className="block min-w-0"><span className="text-sm font-medium text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">Email Gmail <Lock className="w-3 h-3 text-slate-400" /></span><input type="email" inputMode="email" readOnly value={form.email} className="mt-1.5 w-full px-3 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 text-slate-600 dark:text-slate-300 cursor-not-allowed min-h-[44px]" placeholder="namakader@gmail.com" /></label>
            <label className="block min-w-0 sm:col-span-2"><span className="text-sm font-medium text-slate-700 dark:text-slate-200">Wilayah Tugas</span><input value={form.wilayah} onChange={(e) => setForm({ ...form, wilayah: e.target.value })} className="mt-1.5 w-full px-3 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 min-h-[44px]" placeholder="Desa/Kelurahan, Kecamatan, Puskesmas" /></label>
            <label className="block sm:col-span-2 min-w-0"><span className="text-sm font-medium text-slate-700 dark:text-slate-200">Kontak / ID Kader <span className="text-slate-400 font-normal">(opsional)</span></span><input value={form.kontak} onChange={(e) => setForm({ ...form, kontak: e.target.value })} className="mt-1.5 w-full px-3 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500 min-h-[44px]" placeholder="No. HP / ID / keterangan kontak" /></label>
            <label className="block sm:col-span-2 min-w-0"><span className="text-sm font-medium text-slate-700 dark:text-slate-200">Bio / Catatan Tugas Lapangan</span><textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={4} className="mt-1.5 w-full px-3 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500" placeholder="Contoh: Fokus pendampingan keluarga pasien TBC di wilayah kerja Posyandu..." /></label>
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">Hanya wilayah tugas, kontak/ID kader, dan catatan lapangan yang dapat diubah. Identitas akun Google tetap tersinkron otomatis.</p>
          <div className="mt-auto flex justify-end pt-5">
            <button type="submit" disabled={saving} className={`${actionButtonClass} w-full bg-teal-600 text-white hover:bg-teal-700 sm:w-auto`}><Save className="w-4 h-4" />{saving ? 'Menyimpan...' : 'Simpan Profil'}</button>
          </div>
        </form>
      </div>

      <section className="space-y-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Ringkasan & Catatan</span>
            <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">Progres Belajar Kader</h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">Semua kartu sejajar dengan tinggi dan padding yang seragam.</p>
        </div>

        <div className="grid grid-cols-1 items-stretch auto-rows-fr gap-5 xl:grid-cols-3">
          <section className={cardClass}>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Ringkasan Progres</h3>
            <div className="flex items-end justify-between mb-2 gap-3">
              <span className="text-3xl font-extrabold text-teal-700 dark:text-teal-300">{pct}%</span>
              <span className="text-sm text-slate-500">{done}/{MODULES.length} modul selesai</span>
            </div>
            <div className="h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4"><div className="h-full bg-teal-500 rounded-full transition-all" style={{ width: `${pct}%` }} /></div>
            <div className="space-y-2">
              {quizSummaries.map((s, i) => (
                <div key={QUIZZES[i].id} className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">Kuis {i + 1}</span>
                    <span className={`font-extrabold ${s.best && s.best.score >= 70 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-200'}`}>{s.best ? `${s.best.score}/100` : '-'}</span>
                  </div>
                  <div className="mt-1 flex flex-wrap justify-between gap-x-2 gap-y-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <span>{s.attemptsUsed}/3 percobaan · {s.exhausted ? 'Terpenuhi' : `Sisa ${s.attemptsLeft}`}</span>
                    <span className={s.passed ? 'font-semibold text-emerald-600 dark:text-emerald-400' : ''}>{s.passed ? 'Lulus' : s.best ? 'Belum lulus' : 'Belum ada'}</span>
                  </div>
                  {s.best && <div className="mt-1 truncate text-[11px] text-slate-500 dark:text-slate-400">Terbaik: {formatDate(s.best.date)}{s.best.durationSeconds !== undefined ? ` · ${formatDuration(s.best.durationSeconds)}` : ''}</div>}
                  <div className="mt-2 space-y-1 border-t border-slate-200 pt-2 dark:border-slate-700">
                    {s.attempts.slice(0, 3).map((a, i) => (
                      <div key={`${a.date}-${i}`} className="flex flex-wrap items-center justify-between gap-x-2 text-[10px] text-slate-500 dark:text-slate-400">
                        <span>Percobaan {s.attempts.length - i}</span>
                        <span className="min-w-0 flex-1 truncate text-right">{formatDate(a.date)}{a.durationSeconds !== undefined ? ` · ${formatDuration(a.durationSeconds)}` : ''}{a.autoSubmitted ? ' · otomatis' : ''}</span>
                        <span className={`font-bold ${a.score >= 70 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-700 dark:text-slate-200'}`}>{a.score}/100</span>
                      </div>
                    ))}
                    {s.attempts.length === 0 && <div className="text-[10px] text-slate-400">Belum ada percobaan tercatat.</div>}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-4">
              <button onClick={() => { if (confirm('Reset semua progres modul dan riwayat kuis? (Profil tetap tersimpan)')) { resetProgress(); flash('ok', 'Progres belajar direset.'); } }} className={`${actionButtonClass} w-full border border-rose-200 font-medium text-rose-700 hover:bg-rose-50 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950/30`}>
                <RotateCcw className="w-4 h-4" />Reset Progres Belajar
              </button>
            </div>
          </section>

          <section className={cardClass}>
            <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Catatan Belajar</span>
                <h3 className="mt-1 font-semibold text-slate-900 dark:text-white sm:text-lg">Catatan Singkat Kader</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">Rangkum tugas lapangan atau poin penting pembelajaran. Tersimpan per akun di dokumen Firestore pengguna.</p>
              </div>
              <span className="text-[11px] text-slate-400">Maks. 2000 karakter</span>
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 2000))}
              rows={4}
              className="min-h-[120px] w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
              placeholder="Contoh: Tanyakan riwayat batuk ≥ 2 minggu dengan bahasa ramah, lalu dampingi rujukan ke Puskesmas bila diperlukan."
            />
            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
              <span className="text-[11px] text-slate-400">{note.length}/2000 karakter</span>
              <button onClick={() => updateQuickNote(note)} disabled={saving || note === state.quickNote} className={`${actionButtonClass} bg-teal-600 text-white hover:bg-teal-700`}>
                <Save className="w-4 h-4" />{saving ? 'Menyimpan...' : 'Simpan Catatan'}
              </button>
            </div>
          </section>

          <section className={cardClass}>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Status Pembelajaran per Bab</h3>
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {MODULES.map((m) => (
                <div key={m.id} className="py-3 flex items-start sm:items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-100 break-words">Bab {m.num}: {m.title}</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 break-words">{m.subtitle}</div>
                  </div>
                  {statusPill(m.id)}
                </div>
              ))}
            </div>
            <div className="mt-auto pt-4">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-start gap-3">
                <Award className="w-5 h-5 text-teal-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-slate-600 dark:text-slate-300 min-w-0">
                  <span className="font-semibold text-slate-800 dark:text-slate-100">Status modul: </span>
                  {pct === 100 && passed ? 'Siaga TBC - Anda menyelesaikan seluruh modul dan lulus kuis.' : pct === 100 ? 'Semua bab selesai. Kerjakan/ulangi kuis hingga lulus (>=70) untuk status Siaga TBC.' : 'Terus lanjutkan belajar sampai semua bab selesai dan kuis lulus.'}
                </div>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
