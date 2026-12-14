import type { MediaItem } from '../types';
import { ImageOff, PlayCircle, Volume2 } from 'lucide-react';

export function PlaceholderMedia({ item }: { item: MediaItem }) {
  const isVideo = item.type === 'video';
  const isAudio = item.type === 'audio';
  return (
    <div className="w-full min-h-[180px] rounded-xl border border-dashed border-teal-200 dark:border-teal-800 bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-slate-800 dark:to-slate-800/60 flex flex-col items-center justify-center text-center p-5 gap-3">
      <div className="w-12 h-12 rounded-2xl bg-white dark:bg-slate-900 shadow-sm flex items-center justify-center text-teal-600 dark:text-teal-300">
        {isVideo ? <PlayCircle className="w-7 h-7" /> : isAudio ? <Volume2 className="w-7 h-7" /> : <ImageOff className="w-6 h-6" />}
      </div>
      <div className="min-w-0">
        <p className="font-semibold text-slate-800 dark:text-slate-100 text-sm">{item.title}</p>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md">Media belum tersedia untuk slot ini.</p>
      </div>
      <span className="text-[11px] px-2 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-300">Akan ditampilkan saat aset tersedia</span>
    </div>
  );
}

export function MediaDisplay({ item, className = '' }: { item: MediaItem; className?: string }) {
  if (!item.source) return <PlaceholderMedia item={item} />;
  if (item.type === 'video') {
    return <video controls className={`w-full rounded-xl bg-slate-900 ${className}`} src={item.source} preload="metadata"><track kind="captions" /></video>;
  }
  if (item.type === 'audio') {
    return (
      <div className={`w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4 ${className}`}>
        <div className="flex items-center gap-3 mb-3 text-slate-700 dark:text-slate-200 min-w-0"><Volume2 className="w-5 h-5 text-teal-600 flex-shrink-0" /><span className="font-medium text-sm truncate">{item.title}</span></div>
        <audio controls className="w-full" src={item.source} preload="metadata" />
      </div>
    );
  }
  return <img src={item.source} alt={item.title} className={`block w-full h-auto rounded-xl object-contain bg-slate-100 dark:bg-slate-800 ${className}`} loading="lazy" />;
}
