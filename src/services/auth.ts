import { auth } from '../lib/firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile as fbUpdateProfile,
  type User,
} from 'firebase/auth';
import type { UserProfile } from '../types';
import { defaultProgress, ensureUserData, getUserData, updateUserProfile, hasMeaningfulProgress, type UserProgressData } from './userData';

function requireAuth() {
  if (!auth) throw new Error('Layanan akun belum tersedia.');
  return auth;
}

export function subscribeAuth(callback: (user: User | null) => void) {
  const a = requireAuth();
  return onAuthStateChanged(a, callback);
}

function fallbackProfileFromUser(user: Partial<User> | null | undefined, emailHint?: string): UserProfile {
  const email = (user?.email || emailHint || '').trim().toLowerCase();
  return {
    name: user?.displayName || (email ? email.split('@')[0] : 'Kader'),
    email,
    role: 'Kader Edukasi TBC',
    wilayah: '',
    kontak: '',
    bio: '',
    avatar: user?.photoURL || '',
    avatarType: user?.photoURL ? 'url' : 'initials',
  };
}

async function ensureAndLoad(user: User, profile: UserProfile, localProgress?: Partial<UserProgressData> | null) {
  const existing = await getUserData(user.uid);
  if (existing) {
    // Identitas dari Auth/Firebase adalah sumber kebenaran; progress Firestore tidak diwariskan dari lokal.
    const patch: Partial<UserProfile> = {};
    if (profile.email && existing.profile.email !== profile.email) patch.email = profile.email;
    if (profile.name && existing.profile.name !== profile.name) patch.name = profile.name;
    // Jika login Google punya photoURL, simpan sinkron ke profil.
    if (profile.avatar && (!existing.profile.avatar || existing.profile.avatar !== profile.avatar)) {
      patch.avatar = profile.avatar;
      patch.avatarType = profile.avatarType;
    }
    if (Object.keys(patch).length) {
      try { await updateUserProfile(user.uid, patch); } catch { /* non-blocking */ }
      return { profile: { ...existing.profile, ...patch, role: 'Kader Edukasi TBC' as const }, progress: existing.progress, migrated: false, isNew: false };
    }
    return { profile: existing.profile, progress: existing.progress, migrated: false, isNew: false };
  }

  // Doc does not exist: migrate local progress only when valid.
  const shouldMigrate = hasMeaningfulProgress(localProgress);
  const ensured = await ensureUserData(user.uid, profile, shouldMigrate ? localProgress : null);
  // For brand-new docs, persist Google photo (avatar URL) if present.
  if (ensured.isNew && profile.avatar && profile.avatarType === 'url') {
    try { await updateUserProfile(user.uid, { avatar: profile.avatar, avatarType: 'url' }); } catch { /* non-blocking */ }
  }
  return { profile: ensured.doc.profile, progress: ensured.doc.progress, migrated: ensured.migrated, isNew: ensured.isNew };
}

async function syncGoogleIdentity(user: User, profile: UserProfile): Promise<UserProfile> {
  const patch: Partial<UserProfile> = {};
  const authName = user.displayName || fallbackProfileFromUser(user).name;
  const authEmail = (user.email || '').trim().toLowerCase();
  if (authName && profile.name !== authName) patch.name = authName;
  if (authEmail && profile.email !== authEmail) patch.email = authEmail;
  if (user.photoURL && (profile.avatar !== user.photoURL || profile.avatarType !== 'url')) {
    patch.avatar = user.photoURL;
    patch.avatarType = 'url';
  }
  if (Object.keys(patch).length) {
    try { await updateUserProfile(user.uid, patch); } catch { /* non-blocking */ }
    return { ...profile, ...patch, role: 'Kader Edukasi TBC' };
  }
  return { ...profile, role: 'Kader Edukasi TBC' };
}

export async function registerKader(params: {
  name: string;
  email: string;
  password: string;
  wilayah?: string;
  localProgress?: Partial<UserProgressData> | null;
}): Promise<{ user: User; profile: UserProfile; progress: UserProgressData; migrated: boolean; isNew: boolean }> {
  const a = requireAuth();
  const cred = await createUserWithEmailAndPassword(a, params.email.trim().toLowerCase(), params.password);
  if (params.name.trim()) {
    try { await fbUpdateProfile(cred.user, { displayName: params.name.trim() }); } catch { /* non-blocking */ }
  }
  const profile: UserProfile = {
    name: params.name.trim(),
    email: params.email.trim().toLowerCase(),
    role: 'Kader Edukasi TBC',
    wilayah: (params.wilayah || '').trim(),
    kontak: '',
    bio: '',
    avatar: '',
    avatarType: 'initials',
  };
  const ensured = await ensureUserData(cred.user.uid, profile, params.localProgress);
  // Ensure profile fields from form are persisted for new doc (and safe for existing edge case)
  await updateUserProfile(cred.user.uid, { name: profile.name, email: profile.email, wilayah: profile.wilayah }).catch(() => {});
  const finalProfile = { ...ensured.doc.profile, ...profile, role: 'Kader Edukasi TBC' as const };
  return { user: cred.user, profile: finalProfile, progress: ensured.doc.progress, migrated: ensured.migrated, isNew: ensured.isNew };
}

export async function loginKader(params: {
  email: string;
  password: string;
  localProgress?: Partial<UserProgressData> | null;
}): Promise<{ user: User; profile: UserProfile; progress: UserProgressData; migrated: boolean; isNew: boolean }> {
  const a = requireAuth();
  const cred = await signInWithEmailAndPassword(a, params.email.trim().toLowerCase(), params.password);
  const fallbackProfile = fallbackProfileFromUser(cred.user, params.email);
  const res = await ensureAndLoad(cred.user, fallbackProfile, params.localProgress);
  return { user: cred.user, profile: res.profile, progress: res.progress, migrated: res.migrated, isNew: res.isNew };
}

export async function loginWithGoogle(params: {
  localProgress?: Partial<UserProgressData> | null;
}): Promise<{ user: User; profile: UserProfile; progress: UserProgressData; migrated: boolean; isNew: boolean; redirected?: boolean }> {
  const a = requireAuth();
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });

  try {
    const cred = await signInWithPopup(a, provider);
    const profile = fallbackProfileFromUser(cred.user);
    const res = await ensureAndLoad(cred.user, profile, params.localProgress);
    const syncedProfile = await syncGoogleIdentity(cred.user, res.profile);
    return { user: cred.user, profile: syncedProfile, progress: res.progress, migrated: res.migrated, isNew: res.isNew };
  } catch (e: unknown) {
    const code = typeof e === 'object' && e && 'code' in e ? String((e as { code?: string }).code) : '';
    // Popup blocked / unsupported in this browser context -> fallback to redirect
    if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment' || code === 'auth/cancelled-popup-request') {
      await signInWithRedirect(a, provider);
      return { user: null as unknown as User, profile: fallbackProfileFromUser(null), progress: defaultProgress(), migrated: false, isNew: false, redirected: true };
    }
    throw e;
  }
}

export async function consumeRedirectResult(localProgress?: Partial<UserProgressData> | null) {
  const a = requireAuth();
  const cred = await getRedirectResult(a);
  if (!cred?.user) return null;
  const profile = fallbackProfileFromUser(cred.user);
  const res = await ensureAndLoad(cred.user, profile, localProgress);
  const syncedProfile = await syncGoogleIdentity(cred.user, res.profile);
  return { user: cred.user, profile: syncedProfile, progress: res.progress, migrated: res.migrated, isNew: res.isNew };
}

export async function logoutKader() {
  const a = requireAuth();
  await signOut(a);
}
