import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import type { AppState, UserProfile, ModuleStatus, MediaItem, QuizAttempt } from './types';
import { DEFAULT_MEDIA, MAX_QUIZ_ATTEMPTS, MODULES, QUIZ_PASS_SCORE, QUIZZES, moduleProgressPercent, overallProgressPercent } from './data/content';
import { isFirebaseConfigured, auth } from './lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { getAuthErrorMessage } from './lib/firebaseErrors';
import { loginKader, logoutKader, registerKader, loginWithGoogle as loginWithGoogleService, consumeRedirectResult } from './services/auth';
import { addQuizAttemptToSubcollection, ensureUserData, updateUserProfile, saveUserProgress, hasMeaningfulProgress, normalizeProgress, mergeQuizProgress, type UserProgressData } from './services/userData';

const KEY = 'kader-siaga-tbc-v1';
const MIGRATION_KEY = 'kader-siaga-tbc-migrated-v1';

export { moduleProgressPercent, overallProgressPercent };
export { quizProgressPercent } from './data/content';

export type ToastTone = 'success' | 'info' | 'warning';
export type AppToast = { id: number; message: string; tone: ToastTone };

function defaultProgress(): UserProgressData {
  const ms: Record<string, ModuleStatus> = {};
  MODULES.forEach((m) => { ms[m.id] = 'belum'; });
  return { moduleStatus: ms, moduleNotes: {}, quizAttempts: [], quizBestScores: {}, quickNote: '', progressPercent: 0, lastModuleId: 'm1' };
}

function defaultState(): AppState {
  return {
    session: null,
    theme: 'light',
    ...defaultProgress(),
    media: DEFAULT_MEDIA,
  };
}

function mergeMedia(saved: MediaItem[]): MediaItem[] {
  const byId = new Map(saved.map((m) => [m.id, m]));
  DEFAULT_MEDIA.forEach((d) => { if (!byId.has(d.id)) byId.set(d.id, d); });
  return Array.from(byId.values());
}

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = defaultState();
    const media = Array.isArray(parsed.media) && parsed.media.length ? mergeMedia(parsed.media as MediaItem[]) : base.media;
    const progress = normalizeProgress({
      moduleStatus: (parsed.moduleStatus as any) || base.moduleStatus,
      moduleNotes: (parsed.moduleNotes as any) || {},
      quizAttempts: (parsed.quizAttempts as any) || [],
      quizBestScores: (parsed.quizBestScores as any) || {},
      quickNote: (parsed.quickNote as any) || '',
      progressPercent: (parsed.progressPercent as any) || 0,
      lastModuleId: (parsed.lastModuleId as any) || 'm1',
    });
    return {
      ...base,
      ...parsed,
      ...progress,
      media,
      session: parsed.session && parsed.session.loggedIn ? (parsed.session as AppState['session']) : null,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
    };
  } catch {
    return defaultState();
  }
}

function normalizeProfile(p: Partial<UserProfile> & { email?: string; name?: string }): UserProfile {
  return {
    name: (p.name || '').trim() || 'Kader',
    email: (p.email || '').trim().toLowerCase(),
    role: 'Kader Edukasi TBC',
    wilayah: (p.wilayah || '').trim(),
    kontak: (p.kontak || '').trim(),
    bio: (p.bio || '').trim(),
    avatar: typeof p.avatar === 'string' ? p.avatar : '',
    avatarType: p.avatarType || 'initials',
  };
}

function wasMigratedForUid(uid: string): boolean {
  try {
    const raw = localStorage.getItem(MIGRATION_KEY);
    if (!raw) return false;
    const parsed = JSON.parse(raw) as Record<string, boolean>;
    return !!parsed[uid];
  } catch {
    return false;
  }
}

function markMigratedForUid(uid: string) {
  try {
    const raw = localStorage.getItem(MIGRATION_KEY);
    const parsed = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    parsed[uid] = true;
    localStorage.setItem(MIGRATION_KEY, JSON.stringify(parsed));
  } catch { /* ignore */ }
}

function clearLocalProgressData() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const base = defaultState();
    // Keep theme/media/session-agnostic prefs; wipe progress so it cannot leak to other accounts.
    const cleaned: AppState = {
      ...base,
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      media: Array.isArray(parsed.media) && parsed.media.length ? mergeMedia(parsed.media as MediaItem[]) : base.media,
      session: null,
      ...defaultProgress(),
    };
    localStorage.setItem(KEY, JSON.stringify(cleaned));
  } catch { /* ignore */ }
}

function getLocalProgressSnapshot(s: AppState): UserProgressData {
  return normalizeProgress({
    moduleStatus: s.moduleStatus,
    moduleNotes: s.moduleNotes,
    quizAttempts: s.quizAttempts,
    quizBestScores: s.quizBestScores,
    quickNote: s.quickNote,
    progressPercent: s.progressPercent,
    lastModuleId: s.lastModuleId,
  });
}

function hasLocalMeaningfulProgress(s: AppState): boolean {
  return hasMeaningfulProgress(getLocalProgressSnapshot(s));
}

interface AuthResult { ok: boolean; error?: string; migrated?: boolean; redirected?: boolean }

interface Ctx {
  state: AppState;
  authReady: boolean;
  authBusy: boolean;
  saving: boolean;
  quizFocus: boolean;
  setQuizFocus: (active: boolean) => void;
  toast: AppToast | null;
  notify: (message: string, tone?: ToastTone) => void;
  isCloudMode: boolean;
  login: (p: UserProfile) => void; // local fallback mode
  loginWithEmail: (email: string, password: string) => Promise<AuthResult>;
  registerWithEmail: (name: string, email: string, password: string, wilayah?: string) => Promise<AuthResult>;
  loginWithGoogle: () => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (patch: Partial<UserProfile>) => void;
  toggleTheme: () => void;
  setTheme: (t: 'light' | 'dark') => void;
  setModuleStatus: (id: string, s: ModuleStatus) => void;
  setModuleNote: (id: string, note: string) => void;
  updateQuickNote: (note: string) => void;
  markModuleOpened: (id: string) => void;
  addQuizAttempt: (a: QuizAttempt) => void;
  resetProgress: () => void;
  upsertMedia: (item: MediaItem) => void;
  updateMedia: (id: string, patch: Partial<MediaItem>) => void;
  resetMedia: () => void;
  importMedia: (items: MediaItem[]) => void;
  resetAll: () => void;
}

const AppContext = createContext<Ctx | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(loadState);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [authBusy, setAuthBusy] = useState(false);
  const [saving, setSaving] = useState(false);
  const [quizFocus, setQuizFocus] = useState(false);
  const [toast, setToast] = useState<AppToast | null>(null);
  const savingCount = useRef(0);
  const toastTimer = useRef<number | null>(null);
  const stateRef = useRef(state);
  useEffect(() => { stateRef.current = state; }, [state]);

  const beginSave = () => {
    savingCount.current += 1;
    setSaving(true);
  };
  const endSave = () => {
    savingCount.current = Math.max(0, savingCount.current - 1);
    if (savingCount.current === 0) setSaving(false);
  };

  const notify = useCallback((message: string, tone: ToastTone = 'success') => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message, tone });
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  useEffect(() => () => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current);
  }, []);

  const persistProgress = (next: AppState, message?: string, tone: ToastTone = 'success') => {
    const uid = stateRef.current.session?.uid;
    if (!isFirebaseConfigured || !uid) {
      if (message) notify(message, tone);
      return;
    }
    beginSave();
    saveUserProgress(uid, getLocalProgressSnapshot(next))
      .then(() => { if (message) notify(message, tone); })
      .catch((e) => { console.error('Sync progress failed:', e); notify('Progres gagal disimpan. Coba lagi.', 'warning'); })
      .finally(endSave);
  };

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* quota - ignore gracefully */ }
  }, [state]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  // Firebase auth session listener (cloud mode)
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthReady(true);
      return;
    }

    // Handle Google redirect result (fallback when popup is blocked).
    // Do not pass localProgress here (UID unknown yet). onAuthStateChanged will handle safe per-UID sync/migration.
    (async () => {
      try {
        await consumeRedirectResult(null);
      } catch (e) {
        console.error('Redirect auth result error:', e);
      }
    })();

    const unsub = onAuthStateChanged(auth, async (user) => {
      try {
        if (!user) {
          // Jangan reset progres di sini: bisa menghapus progres lokal yang masih valid
          // untuk kasus migrasi akun baru pertama kali. Progres akan di-set dari Firestore
          // saat user login/sesi terpulihkan.
          setState((s) => ({ ...s, session: null }));
          return;
        }

        const fallback: UserProfile = {
          name: user.displayName || user.email?.split('@')[0] || 'Kader',
          email: (user.email || '').toLowerCase(),
          role: 'Kader Edukasi TBC',
          wilayah: '',
          kontak: '',
          bio: '',
          avatar: user.photoURL || '',
          avatarType: user.photoURL ? 'url' : 'initials',
        };

        const local = stateRef.current;
        // Offer local progress only if meaningful and not already migrated for this uid.
        const localProgressCandidate = hasLocalMeaningfulProgress(local) ? getLocalProgressSnapshot(local) : null;
        const allowLocalMigration = !!localProgressCandidate && !wasMigratedForUid(user.uid);
        const ensured = await ensureUserData(user.uid, fallback, allowLocalMigration ? localProgressCandidate : null);

        // If we migrated local progress into a brand-new Firestore doc for this UID, clear local progress
        // so it cannot leak to the next account on this same browser.
        if (ensured.migrated) {
          markMigratedForUid(user.uid);
          clearLocalProgressData();
        } else if (ensured.isNew) {
          // New account but no meaningful local progress: also clear stale local progress to prevent confusion.
          clearLocalProgressData();
        }

        const profilePatch: Partial<UserProfile> = {};
        const googlePhoto = user.photoURL || '';
        const stored = ensured.doc.profile;
        const authName = user.displayName || fallback.name;
        const authEmail = (user.email || '').toLowerCase();
        if (authName && stored.name !== authName) profilePatch.name = authName;
        if (authEmail && stored.email !== authEmail) profilePatch.email = authEmail;
        if (googlePhoto && (!stored.avatar || stored.avatarType !== 'url' || stored.avatar !== googlePhoto)) {
          profilePatch.avatar = googlePhoto;
          profilePatch.avatarType = 'url';
        }
        // Fallback aman: jika tidak ada foto URL valid, gunakan inisial.
        if (!googlePhoto && !stored.avatar) {
          profilePatch.avatar = '';
          profilePatch.avatarType = 'initials';
        }
        if (Object.keys(profilePatch).length) {
          updateUserProfile(user.uid, profilePatch).catch((e) => console.error('Sync profile failed:', e));
        }

        const progress = normalizeProgress(ensured.doc.progress);
        const mergedProfile = normalizeProfile({
          ...(ensured.doc.profile || fallback),
          ...profilePatch,
          name: authName,
          email: authEmail || stored.email,
          role: 'Kader Edukasi TBC',
        });
        setState((s) => ({
          ...s,
          session: { loggedIn: true, uid: user.uid, profile: mergedProfile },
          // Cloud is source of truth per account; do NOT merge previous account local state.
          ...progress,
        }));
      } catch (e) {
        console.error('Auth sync error:', e);
      } finally {
        setAuthReady(true);
      }
    });
    return () => unsub();
  }, []);

  const api = useMemo<Ctx>(() => ({
    state,
    authReady,
    authBusy,
    saving,
    quizFocus,
    setQuizFocus,
    toast,
    notify,
    isCloudMode: isFirebaseConfigured,
    login: (profile) => setState((s) => ({ ...s, session: { loggedIn: true, profile: normalizeProfile(profile) } })),
    loginWithEmail: async (email, password) => {
      if (!isFirebaseConfigured) return { ok: false, error: 'Layanan akun belum siap. Periksa konfigurasi aplikasi lalu jalankan ulang.' };
      setAuthBusy(true);
      try {
        const local = stateRef.current;
        const localProgress = (!hasLocalMeaningfulProgress(local)) ? null : getLocalProgressSnapshot(local);
        const res = await loginKader({ email, password, localProgress });
        if (res.migrated) { markMigratedForUid(res.user.uid); clearLocalProgressData(); }
        setState((s) => ({
          ...s,
          session: { loggedIn: true, uid: res.user.uid, profile: normalizeProfile(res.profile) },
          ...normalizeProgress(res.progress),
        }));
        return { ok: true, migrated: res.migrated };
      } catch (e) {
        return { ok: false, error: getAuthErrorMessage(e) };
      } finally {
        setAuthBusy(false);
      }
    },
    registerWithEmail: async (name, email, password, wilayah) => {
      if (!isFirebaseConfigured) return { ok: false, error: 'Layanan akun belum siap. Periksa konfigurasi aplikasi lalu jalankan ulang.' };
      setAuthBusy(true);
      try {
        const local = stateRef.current;
        const localProgress = (!hasLocalMeaningfulProgress(local)) ? null : getLocalProgressSnapshot(local);
        const res = await registerKader({ name, email, password, wilayah, localProgress });
        if (res.migrated) { markMigratedForUid(res.user.uid); clearLocalProgressData(); }
        else if (res.isNew) { clearLocalProgressData(); }
        setState((s) => ({
          ...s,
          session: { loggedIn: true, uid: res.user.uid, profile: normalizeProfile(res.profile) },
          ...normalizeProgress(res.progress),
        }));
        return { ok: true, migrated: res.migrated };
      } catch (e) {
        return { ok: false, error: getAuthErrorMessage(e) };
      } finally {
        setAuthBusy(false);
      }
    },
    loginWithGoogle: async () => {
      if (!isFirebaseConfigured) return { ok: false, error: 'Layanan akun belum siap. Periksa konfigurasi aplikasi lalu jalankan ulang.' };
      setAuthBusy(true);
      try {
        const local = stateRef.current;
        const localProgress = (!hasLocalMeaningfulProgress(local)) ? null : getLocalProgressSnapshot(local);
        const res = await loginWithGoogleService({ localProgress });
        if ((res as any).redirected) {
          return { ok: true, redirected: true };
        }
        if (res.migrated) { markMigratedForUid(res.user.uid); clearLocalProgressData(); }
        else if (res.isNew) { clearLocalProgressData(); }
        setState((s) => ({
          ...s,
          session: { loggedIn: true, uid: res.user.uid, profile: normalizeProfile(res.profile) },
          ...normalizeProgress(res.progress),
        }));
        return { ok: true, migrated: res.migrated };
      } catch (e) {
        return { ok: false, error: getAuthErrorMessage(e) };
      } finally {
        setAuthBusy(false);
      }
    },
    logout: async () => {
      if (isFirebaseConfigured) {
        try { await logoutKader(); } catch { /* still clear local session */ }
        // Cloud mode: bersihkan progres lokal/in-memory agar tidak bocor ke akun berikutnya.
        clearLocalProgressData();
        setState((s) => ({ ...s, session: null, ...defaultProgress() }));
      } else {
        // Local fallback mode: pertahankan progres lokal di perangkat.
        setState((s) => ({ ...s, session: null }));
      }
    },
    updateProfile: (patch) => {
      const s = stateRef.current;
      if (!s.session) return;
      const current = s.session.profile;
      const allowedPatch: Partial<UserProfile> = {
        name: current.name,
        email: current.email,
        role: 'Kader Edukasi TBC',
        avatar: current.avatar,
        avatarType: current.avatarType,
      };
      if (typeof patch.wilayah === 'string') allowedPatch.wilayah = patch.wilayah;
      if (typeof patch.kontak === 'string') allowedPatch.kontak = patch.kontak;
      if (typeof patch.bio === 'string') allowedPatch.bio = patch.bio;
      const profile = normalizeProfile({ ...current, ...allowedPatch });
      const cloudPatch: Partial<UserProfile> = {
        wilayah: profile.wilayah,
        kontak: profile.kontak,
        bio: profile.bio,
      };
      setState((prev) => prev.session ? ({ ...prev, session: { ...prev.session, profile } }) : prev);
      if (isFirebaseConfigured && s.session.uid) {
        beginSave();
        updateUserProfile(s.session.uid, cloudPatch)
          .then(() => notify('Profil berhasil diperbarui.'))
          .catch((e) => { console.error('Sync profile failed:', e); notify('Profil gagal disimpan. Coba lagi.', 'warning'); })
          .finally(endSave);
      } else {
        notify('Profil berhasil diperbarui.');
      }
    },
    toggleTheme: () => setState((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' })),
    setTheme: (t) => setState((s) => ({ ...s, theme: t })),
    setModuleStatus: (id, status) => {
      setState((s) => {
        const moduleStatus = { ...s.moduleStatus, [id]: status } as Record<string, ModuleStatus>;
        const nextState = { ...s, moduleStatus, progressPercent: overallProgressPercent(moduleStatus, s.quizAttempts) };
        persistProgress(nextState, status === 'selesai' ? 'Modul selesai. Progres tersimpan.' : 'Progres tersimpan.');
        return nextState;
      });
    },
    setModuleNote: (id, note) => {
      setState((s) => {
        const moduleNotes = { ...s.moduleNotes, [id]: note };
        const nextState = { ...s, moduleNotes };
        persistProgress(nextState);
        return nextState;
      });
    },
    updateQuickNote: (note) => {
      setState((s) => {
        const quickNote = note.slice(0, 2000);
        const nextState = { ...s, quickNote };
        persistProgress(nextState, 'Catatan kader tersimpan.');
        return nextState;
      });
    },
    markModuleOpened: (id) => {
      setState((s) => {
        if (s.lastModuleId === id && s.moduleStatus[id] !== 'belum') return s;
        const cur = s.moduleStatus[id];
        const nextStatus: ModuleStatus = cur === 'selesai' ? 'selesai' : 'sedang';
        const moduleStatus: Record<string, ModuleStatus> = { ...s.moduleStatus, [id]: nextStatus };
        const nextState = { ...s, lastModuleId: id, moduleStatus, progressPercent: overallProgressPercent(moduleStatus, s.quizAttempts) };
        persistProgress(nextState);
        return nextState;
      });
    },
    addQuizAttempt: (a) => {
      const s = stateRef.current;
      const merged = mergeQuizProgress([a, ...s.quizAttempts], s.quizBestScores);
      const nextState = { ...s, ...merged, progressPercent: overallProgressPercent(s.moduleStatus, merged.quizAttempts) };
      setState(nextState);
      persistProgress(nextState, a.autoSubmitted ? 'Waktu habis. Jawaban dan progres tersimpan.' : 'Kuis selesai. Progres tersimpan.');
      if (isFirebaseConfigured && s.session?.uid) {
        addQuizAttemptToSubcollection(s.session.uid, a).catch(() => {});
      }
    },
    resetProgress: () => {
      setState((s) => {
        const next = { ...s, ...defaultProgress() };
        persistProgress(next, 'Progres belajar direset.', 'info');
        return next;
      });
    },
    upsertMedia: (item) => setState((s) => {
      const exists = s.media.some((m) => m.id === item.id);
      return { ...s, media: exists ? s.media.map((m) => (m.id === item.id ? item : m)) : [...s.media, item] };
    }),
    updateMedia: (id, patch) => setState((s) => ({ ...s, media: s.media.map((m) => (m.id === id ? { ...m, ...patch } : m)) })),
    resetMedia: () => setState((s) => ({ ...s, media: DEFAULT_MEDIA })),
    importMedia: (items) => setState((s) => ({ ...s, media: mergeMedia(items) })),
    resetAll: () => { try { localStorage.removeItem(KEY); } catch {} setState(defaultState()); },
    }), [state, authReady, authBusy, saving, quizFocus, toast, notify]);

  return <AppContext.Provider value={api}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return 'K';
  return parts.slice(0, 2).map((p) => p[0].toUpperCase()).join('');
}

export function formatDate(iso: string) {
  try { return new Date(iso).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' }); } catch { return iso; }
}

export function progressPercent(status: Record<string, ModuleStatus>) {
  return moduleProgressPercent(status);
}

export function kaderLevel(state: AppState): string {
  const pct = overallProgressPercent(state.moduleStatus, state.quizAttempts);
  const passed = QUIZZES.every((q) => quizSummary(state, q.id).passed);
  if (pct === 100 && passed) return 'Siaga TBC';
  if (pct >= 70) return 'Kader Mahir';
  if (pct >= 30) return 'Kader Berkembang';
  return 'Kader Pemula';
}

export function formatDuration(seconds = 0) {
  const total = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(total / 60);
  const rest = total % 60;
  return `${String(minutes).padStart(2, '0')}m ${String(rest).padStart(2, '0')}d`;
}

export function quizSummary(state: AppState, quizId: string) {
  const attempts = state.quizAttempts.filter((a) => (a.quizId || 'kuis-1') === quizId);
  const derived = mergeQuizProgress(attempts, state.quizBestScores).quizBestScores[quizId] || null;
  const best = (state.quizBestScores && state.quizBestScores[quizId]) || derived;
  return {
    attempts,
    attemptsUsed: attempts.length,
    attemptsLeft: Math.max(0, MAX_QUIZ_ATTEMPTS - attempts.length),
    exhausted: attempts.length >= MAX_QUIZ_ATTEMPTS,
    best,
    latest: attempts[0] || null,
    passed: !!best && (best.passed || best.score >= QUIZ_PASS_SCORE),
  };
}

export function nextLearningStep(state: AppState) {
  const ongoing = MODULES.find((m) => state.moduleStatus[m.id] === 'sedang');
  const pending = MODULES.find((m) => state.moduleStatus[m.id] === 'belum');
  const target = ongoing || pending;
  if (target) return { label: `Lanjut Bab ${target.num}`, detail: target.title, to: `/modul/${target.id}` };

  const q1 = quizSummary(state, QUIZZES[0].id);
  const q2 = quizSummary(state, QUIZZES[1].id);
  if (q1.attemptsUsed === 0) return { label: 'Kerjakan Kuis 1', detail: 'Uji pemahaman dasar dan deteksi TBC.', to: '/kuis' };
  if (q2.attemptsUsed === 0) return { label: 'Lanjut ke Kuis 2', detail: 'Lanjut ke materi layanan, TOSS TBC, dan rujukan.', to: `/kuis?stage=${QUIZZES[1].id}` };
  if (!q1.passed && q1.attemptsLeft > 0) return { label: 'Ulangi Kuis 1', detail: `Sisa ${q1.attemptsLeft} percobaan untuk meningkatkan skor.`, to: '/kuis' };
  if (!q2.passed && q2.attemptsLeft > 0) return { label: 'Ulangi Kuis 2', detail: `Sisa ${q2.attemptsLeft} percobaan untuk meningkatkan skor.`, to: `/kuis?stage=${QUIZZES[1].id}` };
  return { label: 'Lihat Ringkasan Profil', detail: 'Tinjau pencapaian dan catatan belajar Anda.', to: '/profil' };
}

export function learningStats(state: AppState) {
  const completed = MODULES.filter((m) => state.moduleStatus[m.id] === 'selesai').length;
  const ongoing = MODULES.filter((m) => state.moduleStatus[m.id] === 'sedang').length;
  const notes = Object.values(state.moduleNotes).filter((n) => n.trim().length > 0).length;
  const quizzes = state.quizAttempts.length;
  const summaries = QUIZZES.map((q) => quizSummary(state, q.id));
  const passed = summaries.some((s) => s.passed) || state.quizAttempts.some((a) => a.passed);
  const activities = completed + ongoing + notes + quizzes;
  const lastScore = state.quizAttempts[0]?.score ?? null;
  const totalQuizSeconds = state.quizAttempts.reduce((sum, a) => {
    if (typeof a.durationSeconds !== 'number' || !Number.isFinite(a.durationSeconds)) return sum;
    return sum + Math.max(0, Math.floor(a.durationSeconds));
  }, 0);
  return {
    completed,
    ongoing,
    notes,
    quizzes,
    passed,
    activities,
    lastScore,
    totalQuizSeconds,
    summaries,
    studyMinutes: 0,
  };
}

export function demoProfile(): UserProfile {
  return {
    name: 'Kader Edukasi Demo',
    email: 'kader.demo@gmail.com',
    role: 'Kader Edukasi TBC',
    wilayah: 'Posyandu Melati, Kec. Tarogong Kidul, Kabupaten Garut',
    kontak: '08xx-xxxx-xxxx / ID: KDR-GRT-001',
    bio: 'Kader edukasi yang siap mendampingi edukasi, skrining, dan pendampingan TBC di komunitas.',
    avatar: '',
    avatarType: 'initials',
  };
}
