import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { useApp } from '../store';

const SLIDE_MS = 8000;

const posters = [
  {
    id: 'poster-1',
    title: '01 / 03 Kenali TBC',
    src: '/posters/poster-1.webp',
    fallback: 'https://drive.google.com/uc?export=view&id=115T0CAdIWNiicPO1CjWKpqUrTbXwk9OP',
  },
  {
    id: 'poster-2',
    title: '02 / 03 Deteksi Dini Gejala TBC',
    src: '/posters/poster-2.webp',
    fallback: 'https://drive.google.com/uc?export=view&id=1hI0TBMmGeSZuRuOkB9yI-da8CExaYLXN',
  },
  {
    id: 'poster-3',
    title: '03 / 03 Cegah TBC',
    src: '/posters/poster-3.webp',
    fallback: 'https://drive.google.com/uc?export=view&id=1cAZ4j3p-CS_4KuKCPf6TkVxJUlj6gMHa',
  },
] as const;

export default function PosterSlider() {
  const { quizFocus } = useApp();
  const [index, setIndex] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const paused = manualPaused || quizFocus || hovered;
  const poster = posters[index];

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % posters.length), SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  const goTo = (next: number) => setIndex((next + posters.length) % posters.length);
  const move = (delta: number) => setIndex((current) => (current + delta + posters.length) % posters.length);

  return (
    <section
      className="space-y-4"
      aria-label="Media Edukasi & Informasi Kader"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-teal-700 dark:text-teal-300">Media Edukasi & Informasi Kader</span>
          <h2 className="mt-1 text-lg font-bold text-slate-900 dark:text-white sm:text-xl">Poster Edukasi TBC</h2>
        </div>
        <span className="shrink-0 text-[11px] font-medium text-slate-400 dark:text-slate-500">
          {quizFocus ? 'Dijeda saat kuis' : hovered ? 'Dijeda saat dihover' : manualPaused ? 'Dijeda' : 'Auto 8 detik'}
        </span>
      </div>

      <div className="group relative aspect-[16/9] w-full overflow-hidden rounded-3xl bg-slate-100 shadow-sm ring-1 ring-slate-200/70 dark:bg-slate-800 dark:ring-slate-700 sm:aspect-[21/9]">
        <img
          key={poster.id}
          src={failed[poster.id] ? poster.fallback : poster.src}
          alt={poster.title}
          referrerPolicy="no-referrer"
          onError={() => setFailed((current) => current[poster.id] ? current : { ...current, [poster.id]: true })}
          className="animate-fade h-full w-full object-cover"
        />
        <button
          onClick={() => move(-1)}
          disabled={quizFocus}
          className="absolute left-4 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-700 opacity-75 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:opacity-100 focus-visible:opacity-100 disabled:opacity-40 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-white dark:hover:bg-slate-900/80"
          aria-label="Poster sebelumnya"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => move(1)}
          disabled={quizFocus}
          className="absolute right-4 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/70 text-slate-700 opacity-75 shadow-sm backdrop-blur-md transition-all hover:bg-white hover:opacity-100 focus-visible:opacity-100 disabled:opacity-40 dark:border-slate-600/60 dark:bg-slate-900/60 dark:text-white dark:hover:bg-slate-900/80"
          aria-label="Poster berikutnya"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:px-4">
        <div className="flex items-center gap-1.5">
          {posters.map((item, i) => (
            <button
              key={item.id}
              onClick={() => goTo(i)}
              disabled={quizFocus}
              className={`relative inline-flex h-8 w-9 items-center justify-center overflow-hidden rounded-full text-[11px] font-semibold transition-colors disabled:opacity-40 ${i === index ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'}`}
              aria-label={`Tampilkan ${item.title}`}
              aria-current={i === index}
              title={item.title}
            >
              <span className="relative z-10">{String(i + 1).padStart(2, '0')}</span>
              {i === index && (
                <span
                  key={`${index}-${paused}`}
                  className="poster-progress-fill absolute bottom-0 left-0 h-0.5 w-full bg-blue-300"
                  style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          onClick={() => setManualPaused((value) => !value)}
          disabled={quizFocus}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-700 disabled:opacity-40 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          aria-label={manualPaused ? 'Lanjutkan slider poster' : 'Jeda slider poster'}
          title={manualPaused ? 'Lanjutkan slider' : 'Jeda slider'}
        >
          {manualPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      </div>
    </section>
  );
}
