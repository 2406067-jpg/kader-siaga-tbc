import { db } from '../lib/firebase';
import {
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
  deleteField,
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  type Firestore,
} from 'firebase/firestore';
import type { ModuleStatus, QuizAttempt, QuizBestScore, UserProfile } from '../types';
import { MAX_QUIZ_ATTEMPTS, MODULES, QUIZZES, overallProgressPercent } from '../data/content';

export interface UserProgressData {
  moduleStatus: Record<string, ModuleStatus>;
  moduleNotes: Record<string, string>;
  quizAttempts: QuizAttempt[];
  quizBestScores: Record<string, QuizBestScore>;
  quickNote: string;
  progressPercent: number;
  lastModuleId: string;
}

export interface UserDocument {
  profile: UserProfile;
  progress: UserProgressData;
  migratedFromLocalAt?: unknown;
  createdAt?: unknown;
  updatedAt?: unknown;
}

function requireDb(): Firestore {
  if (!db) throw new Error('Layanan penyimpanan belum tersedia.');
  return db;
}

const QUIZ_IDS = new Set(QUIZZES.map((q) => q.id));

function normalizeQuizId(value: unknown): string {
  return typeof value === 'string' && QUIZ_IDS.has(value) ? value : 'kuis-1';
}

function toBestScore(a: QuizAttempt): QuizBestScore {
  return {
    quizId: normalizeQuizId(a.quizId),
    date: a.date,
    score: a.score,
    correct: a.correct,
    total: a.total,
    passed: a.passed,
    ...(typeof a.durationSeconds === 'number' ? { durationSeconds: a.durationSeconds } : {}),
  };
}

function isBetterBest(a: QuizBestScore, b: QuizBestScore): boolean {
  if (a.score !== b.score) return a.score > b.score;
  if (a.correct !== b.correct) return a.correct > b.correct;
  return a.date >= b.date;
}

export function mergeQuizProgress(
  attempts: QuizAttempt[],
  bestScores?: Record<string, QuizBestScore> | null
): { quizAttempts: QuizAttempt[]; quizBestScores: Record<string, QuizBestScore> } {
  const safeAttempts = attempts
    .filter((a): a is QuizAttempt => !!a && typeof a.date === 'string' && typeof a.score === 'number' && Number.isFinite(a.score) && typeof a.correct === 'number' && typeof a.total === 'number' && typeof a.passed === 'boolean')
    .map((a) => {
      const duration = typeof a.durationSeconds === 'number' && Number.isFinite(a.durationSeconds) && a.durationSeconds >= 0
        ? Math.floor(a.durationSeconds)
        : undefined;
      return {
        ...a,
        quizId: normalizeQuizId(a.quizId),
        ...(duration !== undefined ? { durationSeconds: duration } : {}),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const used: Record<string, number> = {};
  const capped = safeAttempts.filter((a) => {
    used[a.quizId] = (used[a.quizId] || 0) + 1;
    return used[a.quizId] <= MAX_QUIZ_ATTEMPTS;
  });

  const best: Record<string, QuizBestScore> = {};
  if (bestScores && typeof bestScores === 'object') {
    for (const [key, value] of Object.entries(bestScores)) {
      const quizId = normalizeQuizId(key);
      if (!value || typeof value.score !== 'number' || !Number.isFinite(value.score) || typeof value.date !== 'string') continue;
      const candidate: QuizBestScore = {
        quizId,
        date: value.date,
        score: value.score,
        correct: typeof value.correct === 'number' ? value.correct : 0,
        total: typeof value.total === 'number' ? value.total : 0,
        passed: typeof value.passed === 'boolean' ? value.passed : value.score >= 70,
        ...(typeof value.durationSeconds === 'number' && Number.isFinite(value.durationSeconds) ? { durationSeconds: Math.floor(value.durationSeconds) } : {}),
      };
      if (!best[quizId] || isBetterBest(candidate, best[quizId])) best[quizId] = candidate;
    }
  }
  capped.forEach((a) => {
    const candidate = toBestScore(a);
    if (!best[a.quizId] || isBetterBest(candidate, best[a.quizId])) best[a.quizId] = candidate;
  });

  return { quizAttempts: capped, quizBestScores: best };
}

export function defaultProgress(): UserProgressData {
  const moduleStatus: Record<string, ModuleStatus> = {};
  MODULES.forEach((m) => { moduleStatus[m.id] = 'belum'; });
  return { moduleStatus, moduleNotes: {}, quizAttempts: [], quizBestScores: {}, quickNote: '', progressPercent: 0, lastModuleId: 'm1' };
}

function cleanProfile(profile: UserProfile): UserProfile {
  return {
    name: profile.name?.trim() || 'Kader',
    email: (profile.email || '').trim().toLowerCase(),
    role: 'Kader Edukasi TBC',
    wilayah: profile.wilayah?.trim() || '',
    kontak: profile.kontak?.trim() || '',
    bio: profile.bio?.trim() || '',
    avatar: typeof profile.avatar === 'string' ? profile.avatar : '',
    avatarType: profile.avatarType || 'initials',
  };
}

export function normalizeProgress(input?: Partial<UserProgressData> | null): UserProgressData {
  const base = defaultProgress();
  const status: Record<string, ModuleStatus> = { ...base.moduleStatus };
  if (input?.moduleStatus && typeof input.moduleStatus === 'object') {
    for (const [k, v] of Object.entries(input.moduleStatus)) {
      if (v === 'belum' || v === 'sedang' || v === 'selesai') status[k] = v;
    }
  }
  const moduleNotes: Record<string, string> = {};
  if (input?.moduleNotes && typeof input.moduleNotes === 'object') {
    for (const [k, v] of Object.entries(input.moduleNotes)) {
      if (typeof v === 'string') moduleNotes[k] = v;
    }
  }
  const merged = mergeQuizProgress(Array.isArray(input?.quizAttempts) ? input!.quizAttempts : [], input?.quizBestScores);
  const lastModuleId = typeof input?.lastModuleId === 'string' && base.moduleStatus[input.lastModuleId] !== undefined
    ? input.lastModuleId
    : 'm1';
  const quickNote = typeof input?.quickNote === 'string' ? input.quickNote.slice(0, 2000) : '';
  const progressPercent = overallProgressPercent(status, merged.quizAttempts);
  return { moduleStatus: status, moduleNotes, quizAttempts: merged.quizAttempts, quizBestScores: merged.quizBestScores, quickNote, progressPercent, lastModuleId };
}

export function hasMeaningfulProgress(input?: Partial<UserProgressData> | null): boolean {
  if (!input) return false;
  const p = normalizeProgress(input);
  const hasStatus = Object.values(p.moduleStatus).some((s) => s !== 'belum');
  const hasNotes = Object.values(p.moduleNotes).some((n) => n.trim().length > 0);
  const hasQuiz = (p.quizAttempts || []).length > 0;
  const hasLast = p.lastModuleId !== 'm1';
  const hasQuickNote = p.quickNote.trim().length > 0;
  return hasStatus || hasNotes || hasQuiz || hasLast || hasQuickNote;
}

function readProgressFromDocData(data: Record<string, unknown>): UserProgressData {
  // Prefer nested `progress` map (canonical). Also tolerate legacy dotted top-level keys if present.
  const rawProgress = (data.progress && typeof data.progress === 'object')
    ? (data.progress as Partial<UserProgressData>)
    : {};

  const legacyLast = typeof data['progress.lastModuleId'] === 'string' ? (data['progress.lastModuleId'] as string) : undefined;
  const legacyStatus = (data['progress.moduleStatus'] && typeof data['progress.moduleStatus'] === 'object')
    ? (data['progress.moduleStatus'] as Record<string, ModuleStatus>)
    : undefined;
  const legacyNotes = (data['progress.moduleNotes'] && typeof data['progress.moduleNotes'] === 'object')
    ? (data['progress.moduleNotes'] as Record<string, string>)
    : undefined;
  const legacyQuiz = Array.isArray(data['progress.quizAttempts']) ? (data['progress.quizAttempts'] as QuizAttempt[]) : undefined;
  const legacyQuickNote = typeof data['progress.quickNote'] === 'string' ? (data['progress.quickNote'] as string) : undefined;

  return normalizeProgress({
    moduleStatus: (rawProgress.moduleStatus as any) ?? legacyStatus,
    moduleNotes: (rawProgress.moduleNotes as any) ?? legacyNotes,
    quizAttempts: (rawProgress.quizAttempts as any) ?? legacyQuiz,
    quickNote: (rawProgress.quickNote as any) ?? legacyQuickNote,
    lastModuleId: (rawProgress.lastModuleId as any) ?? legacyLast,
  });
}

export async function getUserData(uid: string): Promise<UserDocument | null> {
  const fs = requireDb();
  const ref = doc(fs, 'users', uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) return null;
  const data = snap.data() as Record<string, unknown>;
  const p = (data.profile && typeof data.profile === 'object') ? (data.profile as Partial<UserProfile>) : {};
  const profile = cleanProfile({
    name: (p.name as string) || 'Kader',
    email: (p.email as string) || '',
    role: 'Kader Edukasi TBC',
    wilayah: (p.wilayah as string) || '',
    kontak: (p.kontak as string) || '',
    bio: (p.bio as string) || '',
    avatar: (p.avatar as string) || '',
    avatarType: (p.avatarType as UserProfile['avatarType']) || 'initials',
  });
  const progress = readProgressFromDocData(data);
  return { profile, progress, migratedFromLocalAt: data.migratedFromLocalAt, createdAt: data.createdAt, updatedAt: data.updatedAt };
}

export async function createUserData(
  uid: string,
  profile: UserProfile,
  progress?: Partial<UserProgressData> | null,
  opts?: { migratedFromLocal?: boolean }
): Promise<UserDocument> {
  const fs = requireDb();
  const ref = doc(fs, 'users', uid);
  const clean = cleanProfile(profile);
  const normalized = normalizeProgress(progress);
  const payload: Record<string, unknown> = {
    uid,
    profile: clean,
    // Canonical nested map structure (no dotted field keys)
    progress: normalized,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    // Clean up legacy dotted top-level fields if they ever existed
    'progress.lastModuleId': deleteField(),
    'progress.moduleStatus': deleteField(),
    'progress.moduleNotes': deleteField(),
    'progress.quizAttempts': deleteField(),
  };
  if (opts?.migratedFromLocal) payload.migratedFromLocalAt = serverTimestamp();
  await setDoc(ref, payload, { merge: true });
  return { profile: clean, progress: normalized };
}

export interface EnsureUserDataResult {
  doc: UserDocument;
  migrated: boolean;
  isNew: boolean;
}

/**
 * Ensure users/{uid} exists.
 * - If doc exists: NEVER migrate/inherit local progress. Return Firestore doc.
 * - If doc missing: create it. Migrate local progress ONLY when valid local progress exists.
 */
export async function ensureUserData(
  uid: string,
  profile: UserProfile,
  localProgress?: Partial<UserProgressData> | null
): Promise<EnsureUserDataResult> {
  const existing = await getUserData(uid);
  if (existing) {
    return { doc: existing, migrated: false, isNew: false };
  }
  const shouldMigrate = hasMeaningfulProgress(localProgress);
  const created = await createUserData(uid, profile, shouldMigrate ? localProgress : defaultProgress(), { migratedFromLocal: shouldMigrate });
  return { doc: created, migrated: shouldMigrate, isNew: true };
}

export async function updateUserProfile(uid: string, patch: Partial<UserProfile>) {
  const fs = requireDb();
  const ref = doc(fs, 'users', uid);
  // Use field-path updates so we don't overwrite the whole `profile` map.
  const payload: Record<string, unknown> = {
    'profile.role': 'Kader Edukasi TBC',
    updatedAt: serverTimestamp(),
  };
  if (typeof patch.name === 'string') payload['profile.name'] = patch.name.trim();
  if (typeof patch.email === 'string') payload['profile.email'] = patch.email.trim().toLowerCase();
  if (typeof patch.wilayah === 'string') payload['profile.wilayah'] = patch.wilayah.trim();
  if (typeof patch.kontak === 'string') payload['profile.kontak'] = patch.kontak.trim();
  if (typeof patch.bio === 'string') payload['profile.bio'] = patch.bio.trim();
  // avatar/avatarType tetap didukung di data layer (tanpa UI upload), untuk aset manual.
  if (typeof patch.avatar === 'string') payload['profile.avatar'] = patch.avatar;
  if (typeof patch.avatarType === 'string') payload['profile.avatarType'] = patch.avatarType;

  try {
    await updateDoc(ref, payload);
  } catch {
    // If doc missing, create minimal structure safely.
    const profile: Record<string, unknown> = { role: 'Kader Edukasi TBC' };
    for (const [k, v] of Object.entries(payload)) {
      if (k.startsWith('profile.')) profile[k.slice('profile.'.length)] = v;
    }
    await setDoc(ref, { profile, updatedAt: serverTimestamp() }, { merge: true });
  }
}

/**
 * Save full progress map to Firestore (canonical structure).
 * Replaces the `progress` field to avoid stale keys / inconsistent nested merges.
 */
export async function saveUserProgress(uid: string, progress: UserProgressData): Promise<void> {
  const fs = requireDb();
  const ref = doc(fs, 'users', uid);
  const normalized = normalizeProgress(progress);
  try {
    await updateDoc(ref, {
      progress: normalized,
      updatedAt: serverTimestamp(),
      // cleanup legacy dotted fields if they exist
      'progress.lastModuleId': deleteField(),
      'progress.moduleStatus': deleteField(),
      'progress.moduleNotes': deleteField(),
      'progress.quizAttempts': deleteField(),
    });
  } catch {
    // If doc missing for any reason, create/merge safely.
    await setDoc(ref, { progress: normalized, updatedAt: serverTimestamp() }, { merge: true });
  }
}

export async function addQuizAttemptToSubcollection(uid: string, attempt: QuizAttempt): Promise<void> {
  // Optional audit/history subcollection. Main canonical progress is saved via saveUserProgress().
  try {
    const fs = requireDb();
    const col = collection(fs, 'users', uid, 'quizAttempts');
    const attemptRef = doc(col);
    await setDoc(attemptRef, { ...attempt, createdAt: serverTimestamp() });
  } catch {
    // non-blocking
  }
}

export async function fetchQuizAttempts(uid: string): Promise<QuizAttempt[] | null> {
  try {
    const fs = requireDb();
    const col = collection(fs, 'users', uid, 'quizAttempts');
    const snap = await getDocs(query(col, orderBy('date', 'desc'), limit(20)));
    if (snap.empty) return null;
    return mergeQuizProgress(snap.docs.map((d) => d.data() as QuizAttempt)).quizAttempts;
  } catch {
    return null;
  }
}
