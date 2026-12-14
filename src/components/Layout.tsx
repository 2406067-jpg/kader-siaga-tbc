import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Focus,
  Home,
  Image as ImageIcon,
  Info,
  ListChecks,
  Loader2,
  LogOut,
  Menu,
  Moon,
  MoreVertical,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCircle,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { kaderLevel, learningStats, initials, useApp } from '../store';
import { MODULES } from '../data/content';
import type { UserProfile } from '../types';

const navs: { to: string; label: string; short: string; icon: LucideIcon }[] = [
  { to: '/', label: 'Beranda', short: 'Beranda', icon: Home },
  { to: '/modul', label: 'Modul Pelatihan', short: 'Modul', icon: BookOpen },
  { to: '/media', label: 'Pusat Media', short: 'Media', icon: ImageIcon },
  { to: '/kuis', label: 'Kuis & Evaluasi', short: 'Kuis', icon: Award },
  { to: '/tentang', label: 'Info & Etika', short: 'Info', icon: Info },
  { to: '/panduan', label: 'Panduan & Glosarium TBC', short: 'Panduan', icon: ListChecks },
  { to: '/profil', label: 'Profil Saya', short: 'Profil', icon: UserCircle },
];

const bottomNavPaths = ['/', '/modul', '/media', '/kuis', '/profil'];

type SearchItem = {
  id: string;
  label: string;
  detail: string;
  group: 'Menu' | 'Modul' | 'Media';
  to: string;
  icon: LucideIcon;
};

type Notice = {
  id: string;
  title: string;
  detail: string;
  to?: string;
  icon: LucideIcon;
};

type SidebarProps = {
  compact: boolean;
  pathname: string;
  profile: UserProfile;
  pct: number;
  level: string;
  theme: 'light' | 'dark';
  quizFocus: boolean;
  menuOpen: boolean;
  menuRef: RefObject<HTMLDivElement>;
  onToggleMenu: () => void;
  onNavigate: (to: string) => void;
  onToggleCollapse?: () => void;
  onClose?: () => void;
  onToggleTheme: () => void;
  onLogout: () => void;
};

function SidebarContent({
  compact,
  pathname,
  profile,
  pct,
  level,
  theme,
  quizFocus,
  menuOpen,
  menuRef,
  onToggleMenu,
  onNavigate,
  onClose,
  onToggleTheme,
  onLogout,
}: SidebarProps) {
  const active = (to: string) => pathname === to || (to !== '/' && pathname.startsWith(to));
  const actionClass = compact
    ? 'flex h-12 w-full items-center justify-center rounded-xl px-0'
    : 'grid h-12 w-full grid-cols-[20px_minmax(0,1fr)_16px] items-center gap-3 rounded-xl px-3 text-left';

  return (
    <div className="flex h-full min-h-0 flex-col bg-gradient-to-b from-[#f6fdfb] via-white to-[#effaf7] dark:from-slate-900 dark:via-slate-900 dark:to-[#072b2b]">
      <div className={`relative z-20 flex h-[76px] flex-shrink-0 items-center border-b border-slate-200/80 dark:border-slate-800 ${compact ? 'justify-center gap-1 px-1' : 'justify-between px-5'}`}>
        <div className={`flex min-w-0 items-center ${compact ? 'justify-center gap-1' : 'gap-2'}`}>
          <button onClick={() => onNavigate('/')} className={`flex min-w-0 items-center ${compact ? 'justify-center' : 'gap-3'}`} title="KADER SIAGA TBC">
            <div className={`flex flex-shrink-0 items-center justify-center bg-gradient-to-br from-teal-500 via-teal-600 to-cyan-600 text-white shadow-md shadow-teal-700/20 ${compact ? 'h-8 w-8 rounded-xl' : 'h-11 w-11 rounded-2xl'}`}>
              <ShieldCheck className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
            </div>
            {!compact && (
              <div className="min-w-0 text-left leading-tight">
                <div className="truncate text-sm font-extrabold tracking-wide text-teal-800 dark:text-teal-300">KADER SIAGA TBC</div>
                <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">Edukasi Kader · Cegah & Kendalikan TBC</div>
              </div>
            )}
          </button>
          {!quizFocus && (
            <div ref={menuRef} className="relative">
              <button
                onClick={onToggleMenu}
                onContextMenu={(e) => { e.preventDefault(); onToggleMenu(); }}
                className={`inline-flex flex-shrink-0 items-center justify-center border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 ${compact ? 'h-8 w-8 rounded-lg' : 'h-10 w-10 rounded-xl'}`}
                aria-label="Buka menu samping"
                aria-haspopup="menu"
                aria-expanded={menuOpen}
                title="Menu samping (⋮)"
              >
                <MoreVertical className="h-5 w-5" />
              </button>
              {menuOpen && (
                <div role="menu" className="absolute left-0 top-[calc(100%+8px)] z-50 w-[min(18rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5 shadow-2xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900">
                  <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Semua Menu</div>
                  {navs.map((n) => {
                    const Icon = n.icon;
                    const current = active(n.to);
                    return (
                      <button
                        key={n.to}
                        role="menuitem"
                        onClick={() => { onToggleMenu(); onNavigate(n.to); }}
                        className={`flex h-12 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold ${current ? 'bg-teal-600 text-white' : 'text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800'}`}
                      >
                        <Icon className="h-5 w-5 flex-shrink-0" />
                        <span className="min-w-0 flex-1 truncate">{n.label}</span>
                        {current && <CheckCircle2 className="h-4 w-4 flex-shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
        {onClose && (
          <button onClick={onClose} className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Tutup menu">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 py-4">
        {!compact && <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">Menu Utama</p>}
        <div className="space-y-1.5">
          {navs.map((n) => {
            const Icon = n.icon;
            const current = active(n.to);
            return (
              <NavLink
                key={n.to}
                to={n.to}
                onClick={() => onNavigate(n.to)}
                title={compact ? n.label : undefined}
                className={`flex h-12 w-full items-center rounded-2xl border text-sm font-semibold transition-all duration-200 ${compact ? 'justify-center px-0' : 'gap-3 px-3'} ${current ? 'border-teal-600 bg-gradient-to-r from-teal-600 to-cyan-600 text-white shadow-md shadow-teal-700/20' : 'border-transparent text-slate-600 dark:text-slate-300 hover:border-teal-100 hover:bg-teal-50/70 hover:text-teal-700 dark:hover:border-teal-900 dark:hover:bg-teal-950/30 dark:hover:text-teal-300'}`}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!compact && <span className="truncate">{n.label}</span>}
                {!compact && current && <ChevronRight className="ml-auto h-4 w-4 flex-shrink-0 opacity-80" />}
              </NavLink>
            );
          })}
        </div>
      </nav>

      <div className={`flex-shrink-0 space-y-3 border-t border-slate-200/80 dark:border-slate-800 py-3 ${compact ? 'px-2' : 'px-3'}`}>
        {compact ? (
          <div className="flex justify-center">
            <span className="rounded-full bg-teal-50 px-2 py-1 text-[11px] font-bold text-teal-700 dark:bg-teal-950/40 dark:text-teal-300">{pct}%</span>
          </div>
        ) : (
          <div className="rounded-2xl border border-teal-100 bg-gradient-to-br from-teal-50 via-cyan-50 to-emerald-50 p-4 dark:border-teal-900 dark:from-teal-950/40 dark:via-slate-900 dark:to-cyan-950/20">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-teal-700 shadow-sm dark:bg-slate-900/60 dark:text-teal-300">
                <Sparkles className="h-3 w-3" /> Kader Siaga
              </span>
              <span className="text-sm font-extrabold text-teal-700 dark:text-teal-300">{pct}%</span>
            </div>
            <p className="mx-auto mt-2 max-w-[15rem] text-center text-xs font-medium leading-relaxed text-slate-600 dark:text-slate-300">Bersama Kita Wujudkan Indonesia Bebas TBC</p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/80 dark:bg-slate-800">
              <div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}

        <button
          onClick={() => onNavigate('/profil')}
          title="Buka Profil Saya"
          className={`${actionClass} border border-slate-200 bg-slate-50/70 transition-colors hover:border-teal-200 hover:bg-teal-50/60 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-teal-900`}
        >
          <span className={`flex flex-shrink-0 items-center justify-center ${compact ? 'h-10 w-10' : 'h-5 w-5'}`}>
            <Avatar name={profile.name} src={profile.avatar} avatarType={profile.avatarType} size={compact ? 38 : 20} />
          </span>
          {!compact && (
            <>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{profile.name || 'Kader'}</div>
                <div className="truncate text-[11px] text-slate-500 dark:text-slate-400" title={`${level} · ${profile.email}`}>
                  {level}{profile.email ? ` · ${profile.email}` : ''}
                </div>
              </div>
              <ChevronRight className="h-4 w-4 flex-shrink-0 justify-self-end text-slate-400" />
            </>
          )}
        </button>

        <button
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Mode Siang' : 'Mode Malam'}
          className={`${actionClass} border border-slate-200 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800`}
        >
          <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center">
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </span>
          {!compact && (
            <>
              <span className="truncate">{theme === 'dark' ? 'Mode Siang' : 'Mode Malam'}</span>
              <span className="h-4 w-4 justify-self-end" aria-hidden="true" />
            </>
          )}
        </button>
        <button
          onClick={onLogout}
          title="Keluar / Ganti Akun"
          className={`${actionClass} border border-rose-200 text-sm font-semibold text-rose-700 transition-colors hover:bg-rose-50 dark:border-rose-900/70 dark:text-rose-300 dark:hover:bg-rose-950/30`}
        >
          <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center"><LogOut className="h-5 w-5" /></span>
          {!compact && (
            <>
              <span className="truncate">Keluar / Ganti Akun</span>
              <span className="h-4 w-4 justify-self-end" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default function Layout() {
  const { state, saving, quizFocus, toast, logout, toggleTheme } = useApp();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [notifyOpen, setNotifyOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const searchRef = useRef<HTMLDivElement>(null);
  const notifyRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const nav = useNavigate();
  const loc = useLocation();
  const p = state.session!.profile;
  const pct = state.progressPercent;
  const level = kaderLevel(state);
  const stats = learningStats(state);
  const clockParts = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }).split(':');
  const clockTime = clockParts.join(':');
  const clockDate = now.toLocaleDateString('id-ID', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });

  const doLogout = async () => {
    await logout();
    nav('/login');
  };
  const results = useMemo<SearchItem[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const menu: SearchItem[] = navs
      .filter((n) => `${n.label} ${n.short}`.toLowerCase().includes(q))
      .map((n) => ({ id: `menu-${n.to}`, label: n.label, detail: 'Halaman aplikasi', group: 'Menu', to: n.to, icon: n.icon }));
    const modules: SearchItem[] = MODULES
      .filter((m) => [m.title, m.subtitle, m.summary, m.keyMessage, ...m.objectives, ...m.sections.flatMap((s) => [s.heading, ...s.points])].join(' ').toLowerCase().includes(q))
      .map((m) => ({ id: `modul-${m.id}`, label: `Bab ${m.num}: ${m.title}`, detail: m.subtitle, group: 'Modul', to: `/modul/${m.id}`, icon: BookOpen }));
    const media: SearchItem[] = state.media
      .filter((m) => [m.title, m.description, m.attribution].join(' ').toLowerCase().includes(q))
      .map((m) => ({ id: `media-${m.id}`, label: m.title, detail: m.description || 'Materi pendukung', group: 'Media', to: '/media', icon: ImageIcon }));
    const rank = (item: SearchItem) => item.label.toLowerCase().startsWith(q) ? 0 : 1;
    return [...menu, ...modules, ...media].sort((a, b) => rank(a) - rank(b)).slice(0, 8);
  }, [query, state.media]);

  const notices = useMemo<Notice[]>(() => {
    const list: Notice[] = [];
    if (!p.wilayah.trim()) list.push({ id: 'wilayah', title: 'Lengkapi profil kader', detail: 'Wilayah tugas belum diisi.', to: '/profil', icon: UserCircle });
    if (pct === 100 && !stats.passed) list.push({ id: 'kuis-target', title: 'Kuis menunggu Anda', detail: 'Skor minimal 70 untuk meraih Siaga TBC.', to: '/kuis', icon: Award });
    const last = state.quizAttempts[0];
    if (last) list.push({ id: 'kuis-terakhir', title: `Kuis terakhir: ${last.score}/100`, detail: last.passed ? 'Anda sudah lulus evaluasi.' : 'Belum lulus. Ulangi kuis untuk meningkatkan skor.', to: '/kuis', icon: Award });
    if (!list.length) list.push({ id: 'empty', title: 'Semua sudah terkini', detail: 'Belum ada tindakan yang perlu dilakukan.', icon: CheckCircle2 });
    return list.slice(0, 3);
  }, [p.wilayah, pct, state.quizAttempts, stats.passed]);
  const noticeCount = notices.filter((n) => n.to).length;

  useEffect(() => { setActiveIdx(0); }, [query]);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  useEffect(() => {
    if (quizFocus) {
      setQuery('');
      setSearchOpen(false);
      setMenuOpen(false);
    }
  }, [quizFocus]);
  useEffect(() => {
    setOpen(false);
    setQuery('');
    setSearchOpen(false);
    setNotifyOpen(false);
    setMenuOpen(false);
  }, [loc.pathname]);
  useEffect(() => {
    const closePopovers = (e: PointerEvent) => {
      const target = e.target as Node;
      if (searchRef.current && !searchRef.current.contains(target)) setSearchOpen(false);
      if (notifyRef.current && !notifyRef.current.contains(target)) setNotifyOpen(false);
      if (menuRef.current && !menuRef.current.contains(target)) setMenuOpen(false);
    };
    const closeOnEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setNotifyOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', closePopovers);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closePopovers);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);

  const selectResult = (item: SearchItem) => {
    nav(item.to);
    setQuery('');
    setSearchOpen(false);
    setActiveIdx(0);
  };

  const onSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setSearchOpen(false);
      return;
    }
    if (e.key === 'ArrowDown' && results.length) {
      e.preventDefault();
      setSearchOpen(true);
      setActiveIdx((i) => (i + 1) % results.length);
      return;
    }
    if (e.key === 'ArrowUp' && results.length) {
      e.preventDefault();
      setActiveIdx((i) => (i - 1 + results.length) % results.length);
      return;
    }
    if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      selectResult(results[activeIdx]);
    }
  };

  const sidebarProps: SidebarProps = {
    compact: false,
    pathname: loc.pathname,
    profile: p,
    pct,
    level,
    theme: state.theme,
    quizFocus,
    menuOpen,
    menuRef,
    onToggleMenu: () => { if (!quizFocus) setMenuOpen((v) => !v); },
    onNavigate: (to) => { setMenuOpen(false); nav(to); },
    onToggleTheme: toggleTheme,
    onLogout: doLogout,
  };

  return (
    <div className={`min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(204,251,241,0.55),_transparent_32%),linear-gradient(to_bottom,_#f8fafc,_#f0fdfa_35%,_#f8fafc)] text-slate-800 dark:bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.16),_transparent_32%),linear-gradient(to_bottom,_#020617,_#042f2e_35%,_#020617)] dark:text-slate-100 transition-[grid-template-columns] duration-300 overflow-x-clip lg:grid lg:h-screen lg:overflow-hidden ${compact ? 'lg:grid-cols-[88px_minmax(0,1fr)]' : 'lg:grid-cols-[272px_minmax(0,1fr)]'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 z-[70] rounded-lg bg-teal-600 px-3 py-2 text-white">Lewati ke konten</a>

      <aside className="hidden border-r border-slate-200/80 shadow-[8px_0_30px_-24px_rgba(15,23,42,0.45)] dark:border-slate-800 lg:sticky lg:top-0 lg:block lg:h-screen lg:min-h-0 lg:overflow-visible" style={{ width: compact ? 88 : 272 }}>
        <SidebarContent {...sidebarProps} compact={compact} />
      </aside>

      <div className="min-w-0 lg:h-screen lg:overflow-y-auto lg:overscroll-contain">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/85">
        <div className="mx-auto w-full max-w-[1600px] px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:gap-4">
            <div className="flex items-center justify-between gap-2 xl:justify-start">
              <button onClick={() => { setOpen(true); setMenuOpen(false); }} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 lg:hidden" aria-label="Buka menu">
                <Menu className="h-5 w-5" />
              </button>
              <button onClick={() => nav('/')} className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-cyan-600 text-white shadow-sm lg:hidden">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div className="hidden text-left leading-tight sm:block lg:hidden">
                  <div className="truncate text-sm font-extrabold text-teal-800 dark:text-teal-300">KADER SIAGA TBC</div>
                  <div className="truncate text-[10px] text-slate-500 dark:text-slate-400">Dashboard Kader Edukasi TBC</div>
                </div>
              </button>
              <button onClick={() => nav('/profil')} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1 pl-1 pr-2.5 dark:border-slate-700 dark:bg-slate-900 xl:hidden">
                <Avatar name={p.name} src={p.avatar} avatarType={p.avatarType} size={30} />
                <span className="hidden max-w-[130px] truncate text-sm font-medium sm:inline">{p.name || 'Kader'}</span>
              </button>
            </div>

            {quizFocus ? (
              <div className="w-full xl:max-w-xl">
                <div className="flex h-11 items-center gap-2.5 rounded-2xl border border-teal-200 bg-teal-50/80 px-3.5 shadow-sm dark:border-teal-800 dark:bg-teal-950/30">
                  <Focus className="h-4 w-4 flex-shrink-0 text-teal-700 dark:text-teal-300" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold text-teal-800 dark:text-teal-200">Fokus kuis aktif</div>
                    <div className="truncate text-[11px] text-teal-700/80 dark:text-teal-300/80">Pencarian modul dinonaktifkan sampai sesi selesai.</div>
                  </div>
                </div>
              </div>
            ) : (
            <div ref={searchRef} className="relative w-full xl:max-w-xl">
              <div className="flex h-11 items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 shadow-sm transition-colors focus-within:border-teal-400 focus-within:ring-2 focus-within:ring-teal-500/20 dark:border-slate-700 dark:bg-slate-900">
                <Search className="h-4 w-4 flex-shrink-0 text-slate-400" />
                <input
                  value={query}
                  onChange={(e) => { setQuery(e.target.value); setSearchOpen(true); }}
                  onFocus={() => setSearchOpen(true)}
                  onKeyDown={onSearchKeyDown}
                  placeholder="Cari modul, materi, atau menu..."
                  className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400 dark:text-slate-100"
                  aria-label="Pencarian cepat"
                />
                {query && (
                  <button onClick={() => { setQuery(''); setSearchOpen(false); }} className="inline-flex h-6 w-6 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800" aria-label="Hapus pencarian">
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {searchOpen && query.trim() && (
                <div className="absolute left-0 right-0 top-[calc(100%+8px)] z-50 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900">
                  {results.length ? results.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onMouseDown={(e) => e.preventDefault()}
                        onMouseEnter={() => setActiveIdx(i)}
                        onClick={() => selectResult(item)}
                        className={`flex w-full items-center gap-3 border-b border-slate-100 px-3 py-3 text-left last:border-b-0 dark:border-slate-800 ${i === activeIdx ? 'bg-teal-50 dark:bg-teal-950/30' : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'}`}
                      >
                        <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300"><Icon className="h-4 w-4" /></div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{item.label}</div>
                          <div className="truncate text-[11px] text-slate-500 dark:text-slate-400">{item.group} · {item.detail}</div>
                        </div>
                        <ArrowRight className="h-4 w-4 flex-shrink-0 text-slate-300" />
                      </button>
                    );
                  }) : (
                    <p className="px-4 py-4 text-sm text-slate-500 dark:text-slate-400">Tidak ada hasil untuk “{query}”.</p>
                  )}
                </div>
              )}
            </div>
            )}

            <div className="flex flex-wrap items-center justify-end gap-2">
              <div className="hidden items-center gap-2.5 rounded-xl border border-teal-100 bg-teal-50/70 px-3 py-2 md:flex dark:border-teal-900 dark:bg-teal-950/30">
                <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Progres</span>
                <div className="h-2 w-20 overflow-hidden rounded-full bg-white/80 dark:bg-slate-800"><div className="h-full rounded-full bg-gradient-to-r from-teal-500 to-cyan-500" style={{ width: `${pct}%` }} /></div>
                <span className="text-xs font-bold text-teal-700 dark:text-teal-300">{pct}%</span>
              </div>
              <button onClick={() => setCompact((v) => !v)} className="hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 lg:inline-flex" aria-label={compact ? 'Perluas sidebar' : 'Ciutkan sidebar'} title={compact ? 'Perluas sidebar' : 'Ciutkan sidebar'}>
                {compact ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
              </button>
              <button onClick={toggleTheme} className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Ganti tema" title={state.theme === 'dark' ? 'Mode Siang' : 'Mode Malam'}>
                {state.theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <div ref={notifyRef} className="relative">
                <button onClick={() => setNotifyOpen((v) => !v)} className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800" aria-label="Notifikasi" title="Notifikasi">
                  <Bell className="h-5 w-5" />
                  {noticeCount > 0 && <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-teal-600 px-1 text-[10px] font-bold text-white">{noticeCount}</span>}
                </button>
                {notifyOpen && (
                  <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-[min(21rem,85vw)] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 dark:border-slate-700 dark:bg-slate-900">
                    <div className="border-b border-slate-100 px-4 py-3 dark:border-slate-800">
                      <div className="text-sm font-bold text-slate-800 dark:text-slate-100">Notifikasi</div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Info singkat dari progres akun Anda</div>
                    </div>
                    {notices.map((notice) => {
                      const Icon = notice.icon;
                      const content = (
                        <>
                          <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300"><Icon className="h-4 w-4" /></div>
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">{notice.title}</div>
                            <div className="mt-0.5 line-clamp-2 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">{notice.detail}</div>
                          </div>
                        </>
                      );
                      return notice.to ? (
                        <button key={notice.id} onClick={() => { setNotifyOpen(false); nav(notice.to!); }} className="flex w-full items-center gap-3 border-b border-slate-100 px-4 py-3 text-left last:border-b-0 hover:bg-teal-50/60 dark:border-slate-800 dark:hover:bg-teal-950/30">
                          {content}
                          <ArrowRight className="h-4 w-4 flex-shrink-0 text-slate-300" />
                        </button>
                      ) : (
                        <div key={notice.id} className="flex w-full items-center gap-3 px-4 py-3">{content}</div>
                      );
                    })}
                  </div>
                )}
              </div>
              <div className="hidden h-11 items-center gap-2.5 rounded-2xl border border-teal-200/80 bg-gradient-to-br from-white to-teal-50/70 px-3 shadow-sm sm:inline-flex dark:border-teal-900 dark:from-slate-900 dark:to-teal-950/40" title={`${clockTime} · ${clockDate}`} aria-label={`Waktu saat ini ${clockTime}, ${clockDate}`}>
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-300"><Clock3 className="h-4 w-4" /></div>
                <div className="leading-tight">
                  <div className="text-[13px] font-bold tabular-nums text-slate-800 dark:text-slate-100">{clockTime}</div>
                  <div className="mt-0.5 flex items-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400"><CalendarDays className="h-3 w-3 flex-shrink-0 text-teal-600 dark:text-teal-400" /><span className="truncate">{clockDate}</span></div>
                </div>
              </div>
              <div className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 text-[11px] font-semibold tabular-nums text-slate-600 sm:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300" title={`${clockTime} · ${clockDate}`} aria-label={`Waktu saat ini ${clockTime}, ${clockDate}`}>
                <Clock3 className="h-4 w-4 flex-shrink-0 text-teal-600 dark:text-teal-400" />
                <span>{clockParts[0]}:{clockParts[1]}</span>
              </div>
              {saving && (
                <div className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-2.5 text-[11px] font-semibold text-teal-700 sm:text-xs dark:border-teal-800 dark:bg-teal-950/40 dark:text-teal-300" role="status">
                  <Loader2 className="h-3.5 w-3.5 flex-shrink-0 animate-spin" />
                  Menyimpan
                </div>
              )}
              <button onClick={() => nav('/profil')} className="hidden items-center gap-2 rounded-xl border border-slate-200 py-1 pl-1 pr-2.5 hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800 xl:inline-flex">
                <Avatar name={p.name} src={p.avatar} avatarType={p.avatarType} size={30} />
                <span className="hidden max-w-[120px] truncate text-sm font-medium 2xl:inline">{p.name || 'Kader'}</span>
              </button>
              <button onClick={doLogout} className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-rose-200 px-3 text-sm font-medium text-rose-700 hover:bg-rose-50 dark:border-rose-900/70 dark:text-rose-300 dark:hover:bg-rose-950/30 xl:hidden" title="Keluar / Ganti Akun">
                <LogOut className="h-4 w-4" /><span className="hidden sm:inline">Keluar</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/45 backdrop-blur-[2px]" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-[min(20rem,88vw)] border-r border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
            <SidebarContent
              {...sidebarProps}
              compact={false}
              onNavigate={(to) => { setOpen(false); setMenuOpen(false); nav(to); }}
              onClose={() => setOpen(false)}
              onLogout={() => { setOpen(false); void doLogout(); }}
            />
          </aside>
        </div>
      )}

      <main id="main" className="mx-auto w-full max-w-[1600px] px-4 py-5 pb-28 sm:px-6 sm:py-7 lg:px-8 lg:pb-10 animate-fade">
        <div className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 lg:hidden">
          <span className="rounded-full bg-white/80 px-2.5 py-1 font-medium text-teal-700 shadow-sm dark:bg-slate-900/70 dark:text-teal-300">{level}</span>
          <span className="rounded-full bg-white/80 px-2.5 py-1 shadow-sm dark:bg-slate-900/70">{stats.completed} modul selesai · {stats.quizzes} kuis</span>
        </div>
        <Outlet />
      </main>

      <footer className="mt-4 border-t border-slate-200/80 bg-white/70 dark:border-slate-800 dark:bg-slate-950/50">
        <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 text-xs text-slate-500 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <div className="font-semibold text-slate-700 dark:text-slate-200">KADER SIAGA TBC</div>
              <div className="mt-1 leading-relaxed">Edukasi kader untuk pencegahan, deteksi dini, pendampingan pengobatan, dan pengurangan stigma TBC.</div>
            </div>
            <div className="text-left leading-relaxed md:text-right">
              <div>Untuk edukasi, bukan pengganti diagnosis medis.</div>
              <div>Rujukan umum: Kemenkes RI & WHO. Jika ada gejala, hubungi Puskesmas/faskes terdekat.</div>
            </div>
          </div>
        </div>
      </footer>

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed bottom-24 right-4 z-[80] flex max-w-[min(24rem,90vw)] items-start gap-2.5 rounded-2xl border px-4 py-3 text-sm font-medium shadow-2xl lg:bottom-6 ${toast.tone === 'warning' ? 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900 dark:bg-rose-950/80 dark:text-rose-100' : toast.tone === 'info' ? 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100' : 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/80 dark:text-emerald-100'}`}
        >
          {toast.tone === 'warning' ? <AlertCircle className="mt-0.5 h-4 w-4 flex-shrink-0" /> : toast.tone === 'info' ? <Info className="mt-0.5 h-4 w-4 flex-shrink-0" /> : <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0" />}
          <span className="leading-relaxed">{toast.message}</span>
        </div>
      )}

      <nav className="safe-bottom fixed bottom-0 left-0 right-0 z-40 border-t border-slate-200/80 bg-white/95 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-5 gap-1 px-2 py-2">
          {navs.filter((n) => bottomNavPaths.includes(n.to)).map((n) => {
            const Icon = n.icon;
            const current = loc.pathname === n.to || (n.to !== '/' && loc.pathname.startsWith(n.to));
            return (
              <button key={n.to} onClick={() => nav(n.to)} className={`flex flex-col items-center justify-center gap-1 rounded-xl py-2 min-h-[52px] ${current ? 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300' : 'text-slate-500 dark:text-slate-400'}`}>
                <Icon className="h-5 w-5" />
                <span className="text-[10px] font-semibold leading-none">{n.short}</span>
              </button>
            );
          })}
        </div>
      </nav>
      </div>
    </div>
  );
}

export function Avatar({ name, src, size = 40, avatarType }: { name: string; src: string; size?: number; avatarType?: 'url' | 'initials' | 'preset' | 'upload' }) {
  const [broken, setBroken] = useState(false);

  useEffect(() => { setBroken(false); }, [src]);

  const canShowImage = !!src && !broken && (avatarType === 'url' || avatarType === 'upload' || avatarType === 'preset' || !avatarType);

  if (canShowImage) {
    return (
      <img
        src={src}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setBroken(true)}
        className="h-full w-full flex-shrink-0 rounded-full border-2 border-teal-200 bg-slate-100 object-cover dark:border-teal-800"
        style={{ width: size, height: size }}
      />
    );
  }

  return (
    <div
      className="flex flex-shrink-0 items-center justify-center rounded-full border-2 border-teal-200 bg-gradient-to-br from-teal-500 to-cyan-600 font-bold text-white dark:border-teal-800"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-label={name}
      title={name}
    >
      {initials(name)}
    </div>
  );
}
