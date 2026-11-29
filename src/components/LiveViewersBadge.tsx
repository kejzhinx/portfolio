import React from 'react';
import { Eye } from 'lucide-react';
import { useLiveViewers } from '../hooks/useLiveViewers';
import { useTheme } from '../context/ThemeContext';

export default function LiveViewersBadge() {
  const { liveCount } = useLiveViewers();
  const { isDark } = useTheme();

  return (
    <div
      className={`group relative flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border backdrop-blur-md transition-all duration-300 select-none shadow-sm ${
        isDark
          ? 'bg-gradient-to-r from-emerald-950/40 to-slate-900/60 border-emerald-500/30 hover:border-emerald-400/60 text-slate-200 shadow-emerald-950/30'
          : 'bg-gradient-to-r from-emerald-50/90 to-white/95 border-emerald-300/80 hover:border-emerald-400 text-slate-800 shadow-emerald-500/10'
      }`}
      title={`${liveCount} live visitor${liveCount === 1 ? '' : 's'} on this page right now (verified in real time)`}
    >
      {/* Viewing Eye Icon */}
      <Eye size={14} className="text-emerald-500 shrink-0 group-hover:scale-110 transition-transform" />

      {/* Viewer Count */}
      <span className="font-mono font-extrabold text-[12px] text-emerald-600 dark:text-emerald-400 tracking-tight">
        {liveCount}
      </span>

      {/* Viewing Label */}
      <span className="text-[11px] font-semibold tracking-wide text-slate-600 dark:text-slate-300">
        viewing
      </span>
    </div>
  );
}
