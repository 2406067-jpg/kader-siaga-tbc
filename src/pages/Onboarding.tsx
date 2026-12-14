import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, BookOpenCheck, Stethoscope, CheckCircle2 } from 'lucide-react';

type OnboardingProps = {
  onDone: () => void;
  initialSlide?: number;
  previewMode?: boolean;
};

const slides = [
  {
    image: '/01_halaman_pembuka.webp',
    badge: 'Langkah 1 dari 2',
    eyebrow: 'Selamat Datang',
    title: 'Kader Siaga TBC',
    description:
      'Ruang belajar digital untuk kader agar lebih siap mengenal TBC, mencegah penularan, dan mendampingi masyarakat dengan cara yang tepat.',
    points: ['Materi ringkas, ramah, dan mudah dipahami', 'Fokus pencegahan, deteksi dini, dan anti-stigma'],
    accent: 'from-teal-500 via-cyan-500 to-emerald-400',
    soft: 'from-teal-50/90 to-cyan-50/60 dark:from-teal-950/30 dark:to-cyan-950/10',
  },
  {
    image: '/02_kader_siaga.webp',
    badge: 'Langkah 2 dari 2',
    eyebrow: 'Siap Mulai',
    title: 'Belajar Terarah, Dampak Nyata',
    description:
      'Ikuti 6 modul pembelajaran secara bertahap, pahami alur layanan TBC, lalu uji pemahaman melalui kuis evaluasi. Progres tersimpan aman per akun.',
    points: ['6 modul terstruktur dari pengenalan sampai evaluasi', 'Kuis, progres belajar, dan profil tersinkron per akun'],
    accent: 'from-emerald-500 via-teal-500 to-cyan-500',
    soft: 'from-emerald-50/90 to-teal-50/60 dark:from-emerald-950/30 dark:to-teal-950/10',
  },
] as const;

type Dir = 1 | -1;

export default function Onboarding({ onDone, initialSlide = 0, previewMode = false }: OnboardingProps) {
  const [index, setIndex] = useState(() => Math.min(Math.max(initialSlide, 0), slides.length - 1));
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<Dir>(1);
  const [animating, setAnimating] = useState(false);

  const total = slides.length;
  const slide = slides[index];
  const prevSlide = prevIndex !== null ? slides[prevIndex] : null;
  const isLast = index === total - 1;

  useEffect(() => {
    const next = new Image();
    next.src = slides[Math.min(index + 1, total - 1)].image;
    const prev = new Image();
    prev.src = slides[Math.max(index - 1, 0)].image;
  }, [index, total]);

  useEffect(() => {
    if (prevIndex === null) return;
    const t = window.setTimeout(() => {
      setPrevIndex(null);
      setAnimating(false);
    }, 460);
    return () => window.clearTimeout(t);
  }, [prevIndex]);

  const goTo = (next: number) => {
    if (animating || next === index || next < 0 || next >= total) return;
    setDirection(next > index ? 1 : -1);
    setPrevIndex(index);
    setIndex(next);
    setAnimating(true);
  };

  const goNext = () => {
    if (isLast) {
      onDone();
      return;
    }
    goTo(index + 1);
  };

  const goBack = () => goTo(index - 1);

  const enterAnim = useMemo(
    () => (direction === 1
      ? 'onboardInRight 460ms cubic-bezier(0.22, 1, 0.36, 1) both'
      : 'onboardInLeft 460ms cubic-bezier(0.22, 1, 0.36, 1) both'),
    [direction]
  );
  const exitAnim = useMemo(
    () => (direction === 1
      ? 'onboardOutLeft 460ms cubic-bezier(0.22, 1, 0.36, 1) both'
      : 'onboardOutRight 460ms cubic-bezier(0.22, 1, 0.36, 1) both'),
    [direction]
  );

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(204,251,241,0.75),_transparent_45%),linear-gradient(to_bottom,_#f8fafc,_#f0fdfa_45%,_#f8fafc)] dark:bg-[radial-gradient(ellipse_at_top,_rgba(15,118,110,0.18),_transparent_40%),linear-gradient(to_bottom,_#020617,_#042f2e_45%,_#020617)] text-slate-800 dark:text-slate-100 overflow-x-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-20 w-72 h-72 rounded-full bg-teal-200/50 dark:bg-teal-900/20 blur-3xl" />
        <div className="absolute top-1/3 -right-16 w-80 h-80 rounded-full bg-cyan-200/40 dark:bg-cyan-900/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full bg-emerald-200/40 dark:bg-emerald-900/10 blur-3xl" />
      </div>

      <div className="relative min-h-screen flex items-center justify-center px-4 py-6 sm:py-10">
        <div className="w-full max-w-6xl">
          <div className="flex items-center justify-between gap-3 mb-4 sm:mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/85 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 shadow-sm backdrop-blur">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white flex items-center justify-center shadow-sm">
                <Stethoscope className="w-4 h-4" />
              </div>
              <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">KADER SIAGA TBC</span>
            </div>
            <button
              onClick={onDone}
              className="px-3.5 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-teal-700 dark:hover:text-teal-300 hover:bg-white/80 dark:hover:bg-slate-900/70 rounded-xl border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-200"
            >
              {previewMode ? 'Tutup' : 'Lewati'}
            </button>
          </div>

          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-white/70 dark:border-slate-800 rounded-[2rem] shadow-[0_24px_70px_-28px_rgba(15,23,42,0.35)] overflow-hidden">
            <div className="relative overflow-hidden">
              {prevSlide && (
                <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
                  <SlideLayout slide={prevSlide} index={prevIndex ?? 0} total={total} anim={exitAnim} />
                </div>
              )}

              <div className="relative">
                <SlideLayout slide={slide} index={index} total={total} anim={prevSlide ? enterAnim : undefined} />
              </div>
            </div>

            <div className="px-6 sm:px-8 lg:px-10 pb-6 sm:pb-8 -mt-2 lg:-mt-2">
              <div className="lg:ml-[50%] lg:pl-10">
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 mb-6">
                    {slides.map((_, i) => {
                      const active = i === index;
                      return (
                        <button
                          key={i}
                          onClick={() => goTo(i)}
                          aria-label={`Ke slide ${i + 1}`}
                          className={`h-2.5 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            active
                              ? 'w-9 bg-gradient-to-r from-teal-600 to-cyan-500 dark:from-teal-400 dark:to-cyan-400 shadow-sm'
                              : 'w-2.5 bg-slate-300/90 dark:bg-slate-700 hover:bg-slate-400 dark:hover:bg-slate-600'
                          }`}
                        />
                      );
                    })}
                    <span className="ml-2 text-xs text-slate-500 dark:text-slate-400">
                      Langkah {index + 1} dari {total}
                    </span>
                  </div>

                  <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-3">
                    <button
                      onClick={goBack}
                      disabled={index === 0 || animating}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 bg-white/90 dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] min-h-[48px] shadow-sm shadow-slate-900/5"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Kembali
                    </button>

                    <button
                      onClick={goNext}
                      disabled={animating && !isLast}
                      className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 active:scale-[0.98] text-white text-sm font-semibold shadow-lg shadow-teal-700/20 transition-all duration-200 hover:-translate-y-0.5 min-h-[48px] disabled:opacity-70"
                    >
                      <span>{isLast ? (previewMode ? 'Selesai' : 'Masuk ke Web') : 'Next'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 text-center text-[11px] sm:text-xs text-slate-500 dark:text-slate-400">
            Geser pengantar ini untuk mengenal alur belajar KADER SIAGA TBC.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes onboardInRight {
          from { opacity: 0; transform: translateX(36px) scale(0.995); filter: blur(2px); }
          to { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
        }
        @keyframes onboardInLeft {
          from { opacity: 0; transform: translateX(-36px) scale(0.995); filter: blur(2px); }
          to { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
        }
        @keyframes onboardOutLeft {
          from { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
          to { opacity: 0; transform: translateX(-36px) scale(0.995); filter: blur(2px); }
        }
        @keyframes onboardOutRight {
          from { opacity: 1; transform: translateX(0) scale(1); filter: blur(0); }
          to { opacity: 0; transform: translateX(36px) scale(0.995); filter: blur(2px); }
        }
      `}</style>
    </div>
  );
}

function SlideLayout({
  slide,
  index,
  total,
  anim,
}: {
  slide: (typeof slides)[number];
  index: number;
  total: number;
  anim?: string;
}) {
  return (
    <div className="grid lg:grid-cols-2 min-h-[540px] sm:min-h-[580px]" style={anim ? { animation: anim, willChange: 'transform, opacity' } : undefined}>
      {/* Image panel */}
      <div className={`relative p-5 sm:p-7 lg:p-9 bg-gradient-to-br ${slide.soft} border-b lg:border-b-0 lg:border-r border-slate-200/70 dark:border-slate-800 flex items-center justify-center`}>
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-8 left-8 w-24 h-24 rounded-full bg-white/50 dark:bg-white/5 blur-2xl" />
          <div className="absolute bottom-10 right-10 w-28 h-28 rounded-full bg-teal-200/40 dark:bg-teal-500/10 blur-2xl" />
        </div>
        <div className="relative w-full max-w-xl">
          <div className="relative rounded-[1.75rem] bg-white/95 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_18px_45px_-18px_rgba(15,23,42,0.35)] p-3 sm:p-4 overflow-hidden">
            <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${slide.accent}`} />
            <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-600 dark:text-slate-300 shadow-sm">
              {index + 1} / {total}
            </div>
            <div className="relative aspect-[4/5] sm:aspect-[4/4.7] lg:aspect-[4/5] rounded-[1.25rem] bg-gradient-to-b from-slate-50 to-white dark:from-slate-950/60 dark:to-slate-900 overflow-hidden flex items-center justify-center p-2 sm:p-3">
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-contain drop-shadow-[0_10px_24px_rgba(15,23,42,0.12)]"
                draggable={false}
              />
            </div>
          </div>
          <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-3 text-center">
            Tampilan pengantar modul KADER SIAGA TBC
          </p>
        </div>
      </div>

      {/* Content panel */}
      <div className="p-6 sm:p-8 lg:p-10 flex flex-col justify-center min-w-0">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-wider uppercase text-teal-700 dark:text-teal-300 bg-teal-50/90 dark:bg-teal-950/40 px-3 py-1.5 rounded-full border border-teal-100 dark:border-teal-900">
              <Sparkles className="w-3.5 h-3.5" />
              {slide.badge}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-slate-400 bg-slate-100/80 dark:bg-slate-800/80 px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              {slide.eyebrow}
            </span>
          </div>

          <p className="text-sm font-semibold text-teal-700 dark:text-teal-300 mb-2">Edukasi Kader TBC</p>
          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
            {slide.title}
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {slide.description}
          </p>

          <div className="mt-7 space-y-3">
            {slide.points.map((point) => (
              <div key={point} className="flex items-start gap-3 rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 p-3">
                <div className="mt-0.5 w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border border-teal-100 dark:border-teal-900 text-teal-700 dark:text-teal-300 flex items-center justify-center flex-shrink-0 shadow-sm">
                  <BookOpenCheck className="w-4 h-4" />
                </div>
                <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-200 leading-relaxed pt-1.5">{point}</p>
              </div>
            ))}
          </div>

          <div className="h-[112px] sm:h-[104px]" />
        </div>
      </div>
    </div>
  );
}

export function OnboardingRoute({ onDone, defaultSlide = 0, previewMode = false }: { onDone: () => void; defaultSlide?: number; previewMode?: boolean }) {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const slideParam = Number(params.get('slide'));
  const initial = Number.isFinite(slideParam) && slideParam > 0 ? Math.min(slideParam - 1, slides.length - 1) : defaultSlide;
  const preview = previewMode || params.get('preview') === '1';
  return <Onboarding onDone={onDone} initialSlide={initial} previewMode={preview} />;
}

export function useOnboardingNavigator() {
  const nav = useNavigate();
  return {
    openSlide: (slide: number) => nav(`/onboarding?slide=${slide}&preview=1`),
  };
}
