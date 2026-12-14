import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp, formatDate, formatDuration, quizSummary } from '../store';
import { MAX_QUIZ_ATTEMPTS, QUIZ_PASS_SCORE, QUIZZES } from '../data/content';
import type { QuizConfig } from '../types';
import { ArrowRight, Award, CheckCircle2, ChevronLeft, ChevronRight, ClipboardCheck, Clock3, Focus, Loader2, Play, RotateCcw, ShieldCheck, Timer, Trophy, XCircle } from 'lucide-react';
import imgEvaluasi from '../assets/06_hasil_evaluasi_tbc.webp';

type QuizResult = {
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  durationSeconds: number;
  autoSubmitted: boolean;
};

function formatCountdown(totalSeconds: number) {
  const total = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export default function Quiz() {
  const { state, saving, addQuizAttempt, setQuizFocus } = useApp();
  const [sp] = useSearchParams();
  const nav = useNavigate();
  const firstQuiz = QUIZZES[0];
  const secondQuiz = QUIZZES[1];
  const quiz: QuizConfig = QUIZZES.find((q) => q.id === sp.get('stage')) || firstQuiz;
  const durationLimit = quiz.durationMinutes * 60;

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [idx, setIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);
  const [started, setStarted] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [remainingSeconds, setRemainingSeconds] = useState(durationLimit);
  const startedAt = useRef<number | null>(null);
  const deadline = useRef<number | null>(null);
  const finishRef = useRef<(auto: boolean) => void>(() => {});

  const summary = quizSummary(state, quiz.id);
  const firstSummary = quizSummary(state, firstQuiz.id);
  const stageLocked = quiz.id === secondQuiz.id && firstSummary.attemptsUsed === 0;
  const question = quiz.questions[idx];
  const selected = question ? answers[question.id] : undefined;
  const answeredCount = quiz.questions.filter((q) => typeof answers[q.id] === 'number').length;
  const allAnswered = answeredCount === quiz.questions.length;
  const nextAttemptNumber = Math.min(summary.attemptsUsed + 1, MAX_QUIZ_ATTEMPTS);
  const scoreColor = (s: number) => s >= QUIZ_PASS_SCORE ? 'text-emerald-600 dark:text-emerald-400' : s >= 50 ? 'text-amber-600 dark:text-amber-400' : 'text-rose-600 dark:text-rose-400';

  const finish = (auto: boolean) => {
    if (!started || submitted || saving) return;
    if (!auto && !allAnswered) return;
    let correct = 0;
    quiz.questions.forEach((q) => { if (answers[q.id] === q.answer) correct++; });
    const score = quiz.questions.length ? Math.round((correct / quiz.questions.length) * 100) : 0;
    const used = startedAt.current === null ? 0 : Math.floor((Date.now() - startedAt.current) / 1000);
    const durationSeconds = Math.min(Math.max(0, used), durationLimit);
    const res: QuizResult = {
      score,
      correct,
      total: quiz.questions.length,
      passed: score >= QUIZ_PASS_SCORE,
      durationSeconds,
      autoSubmitted: auto,
    };
    setElapsedSeconds(durationSeconds);
    if (auto) setRemainingSeconds(0);
    setResult(res);
    setSubmitted(true);
    setQuizFocus(false);
    addQuizAttempt({ quizId: quiz.id, date: new Date().toISOString(), ...res });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  finishRef.current = finish;

  useEffect(() => {
    startedAt.current = null;
    deadline.current = null;
    setAnswers({});
    setIdx(0);
    setSubmitted(false);
    setResult(null);
    setStarted(false);
    setAgreed(false);
    setElapsedSeconds(0);
    setRemainingSeconds(durationLimit);
    setQuizFocus(false);
  }, [quiz.id, durationLimit, setQuizFocus]);

  useEffect(() => () => setQuizFocus(false), [setQuizFocus]);

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      if (startedAt.current === null || deadline.current === null) return;
      const used = Math.floor((Date.now() - startedAt.current) / 1000);
      const left = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      setElapsedSeconds(Math.min(used, durationLimit));
      setRemainingSeconds(left);
      if (left === 0) finishRef.current(true);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted, durationLimit]);

  const start = () => {
    if (!agreed || summary.exhausted || stageLocked) return;
    const now = Date.now();
    startedAt.current = now;
    deadline.current = now + durationLimit * 1000;
    setRemainingSeconds(durationLimit);
    setElapsedSeconds(0);
    setAnswers({});
    setIdx(0);
    setSubmitted(false);
    setResult(null);
    setStarted(true);
    setQuizFocus(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const reset = () => {
    startedAt.current = null;
    deadline.current = null;
    setAnswers({});
    setIdx(0);
    setSubmitted(false);
    setResult(null);
    setElapsedSeconds(0);
    setRemainingSeconds(durationLimit);
    setAgreed(false);
    setStarted(false);
    setQuizFocus(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToStage = (id: string) => nav(id === firstQuiz.id ? '/kuis' : `/kuis?stage=${id}`);

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">Materi 6 · Evaluasi Bertahap</span>
        <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl dark:text-white">Kuis & Evaluasi Pembelajaran</h1>
        <p className="mt-1 max-w-3xl text-slate-500 dark:text-slate-400">Selesaikan Kuis 1 lalu lanjut ke Kuis 2. Setiap kuis memiliki batas 3 percobaan, nilai resmi adalah skor tertinggi, dan waktu pengerjaan dicatat otomatis.</p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {QUIZZES.map((q, i) => {
          const s = quizSummary(state, q.id);
          const current = q.id === quiz.id;
          return (
            <button key={q.id} onClick={() => goToStage(q.id)} className={`flex min-w-0 items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors ${current ? 'border-teal-500 bg-teal-50/80 dark:border-teal-700 dark:bg-teal-950/30' : 'border-slate-200 bg-white hover:border-teal-200 dark:border-slate-800 dark:bg-slate-900'}`}>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold ${current ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'}`}>{i + 1}</span>
                  <span className="truncate text-sm font-bold text-slate-900 dark:text-white">{q.title}</span>
                </div>
                <div className="mt-1 truncate text-[11px] text-slate-500 dark:text-slate-400">{q.questions.length} soal · {q.durationMinutes} menit · {s.attemptsUsed}/{MAX_QUIZ_ATTEMPTS} percobaan</div>
              </div>
              <div className="flex flex-shrink-0 items-center gap-2">
                {s.passed && <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />}
                <span className={`text-sm font-extrabold ${s.best ? scoreColor(s.best.score) : 'text-slate-400'}`}>{s.best ? `${s.best.score}` : '—'}</span>
                <ArrowRight className="h-4 w-4 text-slate-300" />
              </div>
            </button>
          );
        })}
      </div>

      {stageLocked && (
        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900 dark:bg-amber-950/30">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <ShieldCheck className="mt-0.5 h-6 w-6 flex-shrink-0 text-amber-700 dark:text-amber-300" />
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Selesaikan Kuis 1 terlebih dahulu</h2>
                <p className="mt-1 text-sm leading-relaxed text-amber-900/90 dark:text-amber-100/90">Kuis 2 terbuka setelah Anda memiliki minimal satu percobaan pada Kuis 1.</p>
              </div>
            </div>
            <button onClick={() => nav('/kuis')} className="inline-flex min-h-[44px] flex-shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700"><Play className="h-4 w-4" />Buka Kuis 1</button>
          </div>
        </section>
      )}

      {!started && !stageLocked && summary.exhausted && (
        <section className="rounded-2xl border border-rose-200 bg-white p-5 dark:border-rose-900 dark:bg-slate-900">
          <div className="flex flex-col gap-4 lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:items-center">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"><ClipboardCheck className="h-6 w-6" /></div>
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Percobaan terpenuhi — {quiz.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Anda sudah menggunakan {MAX_QUIZ_ATTEMPTS} dari {MAX_QUIZ_ATTEMPTS} percobaan. Nilai resmi yang tersimpan adalah skor tertinggi di bawah ini.</p>
                {summary.best && (
                  <div className="mt-3 flex flex-wrap gap-2 text-xs">
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">Skor tertinggi: <span className={scoreColor(summary.best.score)}>{summary.best.score}/100</span></span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">Durasi: {formatDuration(summary.best.durationSeconds || 0)}</span>
                    <span className="rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">{summary.best.date ? formatDate(summary.best.date) : '-'}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="grid gap-2">
              {quiz.id === firstQuiz.id && <button onClick={() => nav(`/kuis?stage=${secondQuiz.id}`)} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 text-sm font-semibold text-white hover:bg-teal-700"><ArrowRight className="h-4 w-4" />Lanjut ke Kuis 2</button>}
              <button onClick={() => nav('/')} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800">Kembali ke Beranda</button>
            </div>
          </div>
        </section>
      )}

      {!started && !stageLocked && !summary.exhausted && (
        <section className="rounded-2xl border border-teal-200 bg-white p-5 sm:p-6 dark:border-teal-900 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div className="min-w-0">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300"><ShieldCheck className="h-7 w-7" /></div>
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Persetujuan {quiz.title}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Kuis ini terdiri dari {quiz.questions.length} soal dengan waktu {quiz.durationMinutes} menit. Timer mulai berjalan setelah Anda menekan tombol mulai.</p>
                </div>
              </div>
              <ul className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-600" /><span>Maksimal {MAX_QUIZ_ATTEMPTS} kali percobaan per kuis.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-600" /><span>Nilai resmi adalah skor tertinggi yang pernah diraih.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-600" /><span>Jawaban dikirim otomatis saat waktu habis.</span></li>
                <li className="flex items-start gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-teal-600" /><span>Nilai lulus minimal {QUIZ_PASS_SCORE}/100.</span></li>
              </ul>
              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 flex-shrink-0 rounded border-slate-300 accent-teal-600" />
                <span className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">Saya menyetujui untuk mengerjakan kuis ini dengan jujur, tanpa bantuan pihak lain, dan memahami bahwa waktu serta jumlah percobaan akan dicatat.</span>
              </label>
              <button onClick={start} disabled={!agreed} className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-40"><Play className="h-4 w-4" />Mulai Mengerjakan · Percobaan {nextAttemptNumber} dari {MAX_QUIZ_ATTEMPTS}</button>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Ringkasan kuis</div>
              <div className="mt-3 space-y-2 text-sm">
                <div className="flex items-center justify-between gap-3"><span className="text-slate-500 dark:text-slate-400">Kuis</span><span className="text-right font-bold text-slate-800 dark:text-slate-100">{quiz.id === firstQuiz.id ? '1' : '2'}</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-slate-500 dark:text-slate-400">Jumlah soal</span><span className="font-bold text-slate-800 dark:text-slate-100">{quiz.questions.length}</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-slate-500 dark:text-slate-400">Waktu</span><span className="font-bold text-slate-800 dark:text-slate-100">{quiz.durationMinutes} menit</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-slate-500 dark:text-slate-400">Percobaan</span><span className="font-bold text-slate-800 dark:text-slate-100">{summary.attemptsUsed}/{MAX_QUIZ_ATTEMPTS}</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-slate-500 dark:text-slate-400">Sisa percobaan</span><span className="font-bold text-slate-800 dark:text-slate-100">{summary.attemptsLeft}</span></div>
                <div className="flex items-center justify-between gap-3"><span className="text-slate-500 dark:text-slate-400">Skor tertinggi</span><span className={`font-bold ${summary.best ? scoreColor(summary.best.score) : 'text-slate-400'}`}>{summary.best ? `${summary.best.score}/100` : 'Belum ada'}</span></div>
              </div>
            </div>
          </div>
        </section>
      )}

      {started && (
        <>
          {submitted && result && (
            <div className={`rounded-2xl border p-5 sm:p-6 ${result.passed ? 'border-emerald-200 bg-emerald-50 dark:border-emerald-900 dark:bg-emerald-950/30' : 'border-amber-200 bg-amber-50 dark:border-amber-900 dark:bg-amber-950/30'}`}>
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_280px]">
                <div className="flex min-w-0 items-start gap-4">
                  <div className={`flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl ${result.passed ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300'}`}>
                    {result.passed ? <Trophy className="h-7 w-7" /> : <ClipboardCheck className="h-7 w-7" />}
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">{result.passed ? 'Selamat! Nilai Anda Lulus' : 'Belum Lulus — Yuk Belajar Lagi'}</h2>
                    <p className="mt-1 text-slate-600 dark:text-slate-300">{result.passed ? 'Pertahankan pemahaman ini dan terapkan di lapangan dengan empati serta konsistensi.' : `Nilai Anda belum mencapai ${QUIZ_PASS_SCORE}. Gunakan sisa percobaan untuk memperbaiki skor tertinggi.`}</p>
                    {result.autoSubmitted && <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1 text-[11px] font-semibold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300"><Timer className="h-3.5 w-3.5" />Waktu habis — jawaban dikirim otomatis.</p>}
                    <div className="mt-4 grid gap-2 text-xs sm:grid-cols-2">
                      <div className="rounded-xl border border-white/70 bg-white/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/50"><div className="text-slate-500 dark:text-slate-400">Skor percobaan ini</div><div className={`text-lg font-extrabold ${scoreColor(result.score)}`}>{result.score}/100</div></div>
                      <div className="rounded-xl border border-white/70 bg-white/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/50"><div className="text-slate-500 dark:text-slate-400">Skor tertinggi</div><div className={`text-lg font-extrabold ${summary.best ? scoreColor(summary.best.score) : scoreColor(result.score)}`}>{(summary.best?.score ?? result.score)}/100</div></div>
                      <div className="rounded-xl border border-white/70 bg-white/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/50"><div className="text-slate-500 dark:text-slate-400">Percobaan</div><div className="text-lg font-extrabold text-slate-800 dark:text-slate-100">{summary.attemptsUsed}/{MAX_QUIZ_ATTEMPTS}</div></div>
                      <div className="rounded-xl border border-white/70 bg-white/70 px-3 py-2 dark:border-slate-700 dark:bg-slate-900/50"><div className="text-slate-500 dark:text-slate-400">Lama pengerjaan</div><div className="text-lg font-extrabold text-slate-800 dark:text-slate-100">{formatDuration(result.durationSeconds)}</div></div>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {quiz.id === firstQuiz.id ? (
                        <button onClick={() => nav(`/kuis?stage=${secondQuiz.id}`)} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"><ArrowRight className="h-4 w-4" />Lanjut ke Kuis 2</button>
                      ) : (
                        <button onClick={() => nav('/')} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700"><CheckCircle2 className="h-4 w-4" />Selesai</button>
                      )}
                      {!summary.exhausted && <button onClick={reset} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"><RotateCcw className="h-4 w-4" />Ulangi Kuis</button>}
                    </div>
                  </div>
                </div>
                <div className="w-full">
                  <div className="overflow-hidden rounded-xl border border-slate-200 bg-white/70 dark:border-slate-700 dark:bg-slate-900/40">
                    <img src={imgEvaluasi} alt="Hasil evaluasi pembelajaran TBC" className="block h-auto w-full object-contain" loading="lazy" />
                  </div>
                  <p className="mt-2 text-center text-[11px] text-slate-500 dark:text-slate-400">Ringkasan visual hasil evaluasi pembelajaran.</p>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">{quiz.title}</div>
                  <div className="mt-0.5 text-xs text-teal-700 dark:text-teal-300">Soal {idx + 1} dari {quiz.questions.length} · Percobaan {summary.attemptsUsed}/{MAX_QUIZ_ATTEMPTS}</div>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100 sm:w-40 dark:bg-slate-800"><div className="h-full rounded-full bg-teal-500 transition-all" style={{ width: `${quiz.questions.length ? (answeredCount / quiz.questions.length) * 100 : 0}%` }} /></div>
                  <div className="flex flex-wrap items-center justify-end gap-1.5">
                    <span className={`inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-[11px] font-bold tabular-nums ${remainingSeconds <= 60 ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300' : 'bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-300'}`} aria-label={`Sisa waktu ${formatCountdown(remainingSeconds)}`}><Timer className="h-3.5 w-3.5" />Sisa {formatCountdown(remainingSeconds)}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold tabular-nums text-slate-600 dark:bg-slate-800 dark:text-slate-300"><Clock3 className="h-3.5 w-3.5" />Terpakai {formatDuration(elapsedSeconds)}</span>
                  </div>
                </div>
              </div>

              {question && (
                <>
                  {submitted && <div className="mb-3 text-xs font-semibold text-teal-700 dark:text-teal-300">{question.module}</div>}
                  <h2 className="text-lg font-semibold leading-relaxed text-slate-900 dark:text-white">{question.text}</h2>
                  <div className="mt-5 space-y-3">
                    {question.options.map((opt, i) => {
                      const isSel = selected === i;
                      const isCorrect = question.answer === i;
                      const show = submitted;
                      let cls = 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800';
                      if (show && isCorrect) cls = 'border-emerald-300 bg-emerald-50 dark:border-emerald-800 dark:bg-emerald-950/30';
                      else if (show && isSel && !isCorrect) cls = 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950/30';
                      else if (!show && isSel) cls = 'border-teal-400 bg-teal-50 dark:border-teal-700 dark:bg-teal-950/30';
                      return (
                        <button key={i} disabled={submitted} onClick={() => setAnswers((a) => ({ ...a, [question.id]: i }))} className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors ${cls} ${submitted ? 'cursor-default' : ''}`}>
                          <span className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border text-xs font-bold ${show && isCorrect ? 'border-emerald-600 bg-emerald-600 text-white' : show && isSel && !isCorrect ? 'border-rose-600 bg-rose-600 text-white' : isSel ? 'border-teal-600 bg-teal-600 text-white' : 'border-slate-300 text-slate-500 dark:border-slate-600'}`}>{String.fromCharCode(65 + i)}</span>
                          <span className="flex-1 pt-0.5 text-sm text-slate-700 dark:text-slate-200">{opt}</span>
                          {show && isCorrect && <CheckCircle2 className="h-5 w-5 flex-shrink-0 text-emerald-600" />}
                          {show && isSel && !isCorrect && <XCircle className="h-5 w-5 flex-shrink-0 text-rose-600" />}
                        </button>
                      );
                    })}
                  </div>
                  {submitted && <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800"><div className="mb-1 text-sm font-semibold text-slate-900 dark:text-white">Pembahasan</div><p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{question.explanation}</p></div>}
                </>
              )}

              <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <button onClick={() => setIdx((i) => Math.max(0, i - 1))} disabled={idx === 0} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-medium disabled:opacity-40 dark:border-slate-700"><ChevronLeft className="h-4 w-4" />Sebelumnya</button>
                <div className="flex gap-2">
                  {!submitted ? (
                    <button onClick={() => finish(false)} disabled={!allAnswered || saving || remainingSeconds === 0} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-40">{saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Award className="h-4 w-4" />}{saving ? 'Menyimpan jawaban...' : 'Kumpulkan / Periksa Hasil'}</button>
                  ) : (
                    <button onClick={reset} className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-700"><RotateCcw className="h-4 w-4" />Ulangi Kuis</button>
                  )}
                  <button onClick={() => setIdx((i) => Math.min(quiz.questions.length - 1, i + 1))} disabled={idx === quiz.questions.length - 1} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 text-sm font-medium disabled:opacity-40 dark:border-slate-700">Berikutnya<ChevronRight className="h-4 w-4" /></button>
                </div>
              </div>
              {!submitted && !allAnswered && <p className="mt-3 text-xs text-amber-700 dark:text-amber-300">Jawab semua soal ({answeredCount}/{quiz.questions.length}) untuk mengaktifkan tombol kumpulkan.</p>}
              {!submitted && <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400"><Focus className="h-3.5 w-3.5" />Pencarian modul dinonaktifkan selama sesi ini.</p>}
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-semibold text-slate-900 dark:text-white">Navigasi Soal</h3>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {quiz.questions.map((q, i) => {
                    const answered = typeof answers[q.id] === 'number';
                    const active = i === idx;
                    let cls = 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300';
                    if (submitted) cls = answers[q.id] === q.answer ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300';
                    else if (answered) cls = 'bg-teal-100 text-teal-800 dark:bg-teal-950/50 dark:text-teal-200';
                    return <button key={q.id} onClick={() => setIdx(i)} className={`h-10 rounded-lg text-sm font-semibold ${cls} ${active ? 'ring-2 ring-teal-500 ring-offset-2 dark:ring-offset-slate-900' : ''}`}>{i + 1}</button>;
                  })}
                </div>
                <div className="mt-4 space-y-1 text-xs text-slate-500 dark:text-slate-400">
                  <div><span className="mr-2 inline-block h-3 w-3 rounded bg-teal-100 align-middle dark:bg-teal-950/50" />Sudah dijawab</div>
                  <div><span className="mr-2 inline-block h-3 w-3 rounded bg-slate-100 align-middle dark:bg-slate-800" />Belum dijawab</div>
                  {submitted && <div><span className="mr-2 inline-block h-3 w-3 rounded bg-emerald-100 align-middle dark:bg-emerald-950/50" />Benar / <span className="ml-1 mr-2 inline-block h-3 w-3 rounded bg-rose-100 align-middle dark:bg-rose-950/50" />Salah</div>}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-semibold text-slate-900 dark:text-white">Ringkasan Evaluasi</h3>
                <div className="mt-3 space-y-3">
                  {QUIZZES.map((q) => {
                    const s = quizSummary(state, q.id);
                    return (
                      <button key={q.id} onClick={() => goToStage(q.id)} className="w-full rounded-xl border border-slate-200 p-3 text-left hover:border-teal-200 dark:border-slate-700">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-xs font-bold text-slate-800 dark:text-slate-100">{q.title}</span>
                          <span className={`text-sm font-extrabold ${s.best ? scoreColor(s.best.score) : 'text-slate-400'}`}>{s.best ? `${s.best.score}` : '—'}</span>
                        </div>
                        <div className="mt-2 flex items-center gap-1">
                          {Array.from({ length: MAX_QUIZ_ATTEMPTS }, (_, i) => <span key={i} className={`h-1.5 flex-1 rounded-full ${i < s.attemptsUsed ? 'bg-teal-500' : 'bg-slate-200 dark:bg-slate-700'}`} />)}
                        </div>
                        <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400"><span>{s.attemptsUsed}/{MAX_QUIZ_ATTEMPTS} percobaan</span><span>{s.exhausted ? 'Terpenuhi' : `Sisa ${s.attemptsLeft}`}</span></div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <h3 className="font-semibold text-slate-900 dark:text-white">Riwayat {quiz.id === firstQuiz.id ? 'Kuis 1' : 'Kuis 2'}</h3>
                <div className="mt-2 flex items-center justify-between gap-2 rounded-xl bg-teal-50 px-3 py-2 text-xs dark:bg-teal-950/30">
                  <span className="text-slate-500 dark:text-slate-400">Skor terbaik</span>
                  <span className={`font-extrabold ${summary.best ? scoreColor(summary.best.score) : 'text-slate-400'}`}>{summary.best ? `${summary.best.score}/100` : 'Belum ada'}</span>
                </div>
                {summary.attempts.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Belum ada percobaan untuk kuis ini.</p>
                ) : (
                  <div className="mt-3 max-h-64 space-y-2 overflow-auto pr-1">
                    {summary.attempts.slice(0, MAX_QUIZ_ATTEMPTS).map((a, i) => (
                      <div key={`${a.date}-${i}`} className="rounded-xl bg-slate-50 p-3 dark:bg-slate-800">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Percobaan {summary.attempts.length - i}</span>
                          <span className={`text-sm font-bold ${scoreColor(a.score)}`}>{a.score}/100</span>
                        </div>
                        <div className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{formatDate(a.date)}{a.durationSeconds !== undefined ? ` · ${formatDuration(a.durationSeconds)}` : ''}{a.autoSubmitted ? ' · otomatis' : ''}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
