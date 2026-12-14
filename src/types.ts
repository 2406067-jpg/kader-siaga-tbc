export type Role = 'Kader Edukasi TBC';
export type ModuleStatus = 'belum' | 'sedang' | 'selesai';

export interface UserProfile {
  name: string;
  email: string;
  role: Role;
  wilayah: string;
  kontak: string;
  bio: string;
  avatar: string; // local/static path or data URL (managed via code), '' for initials
  avatarType: 'preset' | 'upload' | 'url' | 'initials';
}

export interface MediaItem {
  id: string;
  type: 'video' | 'gambar' | 'infografis' | 'ilustrasi' | 'animasi' | 'audio';
  title: string;
  description: string;
  source: string; // url or dataURL or local asset URL
  sourceKind: 'url' | 'local' | 'default';
  attribution: string;
  moduleId: string; // 'm1'..'m6' or 'umum'
  duration?: string;
  transcript?: string;
}

export interface QuizAttempt {
  quizId: string;
  date: string;
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  durationSeconds?: number;
  autoSubmitted?: boolean;
}

export interface QuizBestScore {
  quizId: string;
  date: string;
  score: number;
  correct: number;
  total: number;
  passed: boolean;
  durationSeconds?: number;
}

export interface AppState {
  session: { loggedIn: boolean; uid?: string; profile: UserProfile } | null;
  theme: 'light' | 'dark';
  moduleStatus: Record<string, ModuleStatus>;
  moduleNotes: Record<string, string>;
  quizAttempts: QuizAttempt[];
  quizBestScores: Record<string, QuizBestScore>;
  quickNote: string;
  progressPercent: number;
  media: MediaItem[];
  lastModuleId: string;
}

export interface Question {
  id: string;
  module: string;
  text: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface QuizConfig {
  id: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  questions: Question[];
}

export interface ModuleContent {
  id: string;
  num: number;
  title: string;
  subtitle: string;
  icon: string;
  summary: string;
  objectives: string[];
  sections: { heading: string; points: string[] }[];
  keyMessage: string;
  defaultVideoId: string;
  defaultImageId: string;
}
