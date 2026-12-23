import React from 'react';
import { Zap } from 'lucide-react';
import { LANGUAGES } from '../data/curriculum';

export default function IDEStatusBar({
  language,
  lesson,
  stats,
  cursorIndex,
  totalChars,
  isPaused = false,
  theme = {},
}) {
  const activeLang = LANGUAGES.find((l) => l.id === language) || LANGUAGES[0];
  const progressPct = totalChars > 0 ? Math.round((cursorIndex / totalChars) * 100) : 0;
  const isLight = Boolean(theme.isLight);

  return (
    <footer
      className={`h-7 border-t px-3 sm:px-4 flex items-center justify-between text-xs font-sans select-none z-30 shrink-0 transition-colors ${
        isLight
          ? 'bg-card border-border text-muted-foreground'
          : 'bg-black/80 backdrop-blur-3xl border-white/[0.08] text-[#86868b]'
      }`}
    >
      {/* Left: Active Track & File */}
      <div className="flex items-center gap-1.5 sm:gap-2 font-mono text-[11px] min-w-0">
        <span className={`capitalize hidden sm:inline ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
          {activeLang.name}
        </span>
        <span className="opacity-40 hidden sm:inline">•</span>
        <span className={`font-medium truncate max-w-[100px] sm:max-w-[220px] ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
          {lesson?.filename || 'main.py'}
        </span>
        {isPaused && (
          <span
            className={`text-[10px] font-sans px-1.5 py-0.5 rounded-full border animate-pulse ml-1 shrink-0 ${
              isLight
                ? 'bg-accent border-primary/30 text-accent-foreground'
                : 'text-amber-300 bg-amber-500/10 border-amber-500/30'
            }`}
          >
            <span className="hidden sm:inline">Paused (Idle &gt; 5s)</span>
            <span className="sm:hidden">Paused</span>
          </span>
        )}
      </div>

      {/* Right: Key Metrics */}
      <div className="flex items-center gap-2.5 sm:gap-4 text-[11px] font-mono shrink-0">
        <div className={`flex items-center gap-1 font-semibold tabular-nums ${isLight ? 'text-primary' : 'text-[#30d158]'}`}>
          <Zap className="w-3 h-3" />
          <span>{stats.netWpm || 0} WPM</span>
        </div>

        <div className={`flex items-center gap-1 tabular-nums ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
          <span>
            {stats.accuracy || 100}%
            <span className="hidden sm:inline"> Acc</span>
          </span>
        </div>

        <div
          className={`hidden md:block border px-2 py-0.5 rounded-full text-[10px] tabular-nums font-medium ${
            isLight
              ? 'bg-accent border-border text-accent-foreground'
              : 'bg-white/[0.06] border-white/10 text-[#f5f5f7]'
          }`}
        >
          {progressPct}% Typed
        </div>
      </div>
    </footer>
  );
}
