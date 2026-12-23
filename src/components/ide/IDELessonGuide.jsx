import React from 'react';
import {
  BookOpen,
  Lightbulb,
  Terminal,
  X,
  HelpCircle,
} from 'lucide-react';
import TechIcon from '../TechIcon';

export default function IDELessonGuide({
  lesson,
  language,
  theme = {},
  isOpen = true,
  onClose,
}) {
  if (!isOpen || !lesson) return null;
  const isLight = Boolean(theme.isLight);

  return (
    <aside
      className={`w-80 sm:w-88 border-l flex flex-col font-sans text-xs select-none shrink-0 h-full overflow-hidden transition-colors z-20 ${
        isLight
          ? 'bg-card border-border text-card-foreground'
          : 'bg-black/40 backdrop-blur-3xl border-white/[0.08]'
      }`}
    >
      {/* 1. Header */}
      <div
        className={`h-11 px-4 border-b flex items-center justify-between shrink-0 ${
          isLight ? 'border-border bg-card' : 'border-white/[0.08] bg-white/[0.01]'
        }`}
      >
        <div className="flex items-center gap-2">
          <BookOpen className={`w-3.5 h-3.5 ${isLight ? 'text-primary' : 'text-[#30d158]'}`} />
          <span className={`text-xs font-semibold tracking-tight ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
            Lesson Guide
          </span>
        </div>

        {onClose && (
          <button
            onClick={onClose}
            className={`p-1 rounded-full transition-all cursor-pointer ${
              isLight
                ? 'text-muted-foreground hover:text-foreground hover:bg-muted'
                : 'text-[#86868b] hover:text-[#f5f5f7] hover:bg-white/10'
            }`}
            title="Close Guide"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* 2. Scrollable Educational Cards */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 leading-relaxed">
        {/* Lesson Title Banner */}
        <div
          className={`p-4 rounded-xl border space-y-1.5 ${
            isLight
              ? 'bg-background border-border'
              : 'rounded-2xl bg-white/[0.03] border-white/[0.08]'
          }`}
        >
          <div className="flex items-center gap-2">
            <TechIcon id={language} className="w-3.5 h-3.5 shrink-0" />
            <span
              className={`text-[10px] uppercase font-mono font-bold tracking-wider ${
                isLight ? 'text-accent-foreground' : 'text-[#30d158]'
              }`}
            >
              {language}
            </span>
          </div>
          <h3 className={`text-sm font-semibold tracking-tight ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
            {lesson.title}
          </h3>
          <p className={`text-xs ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
            {lesson.task}
          </p>
        </div>

        {/* Card 1: Concept Overview */}
        <div
          className={`p-4 rounded-xl border space-y-1.5 ${
            isLight
              ? 'bg-background border-border'
              : 'rounded-2xl bg-white/[0.02] border-white/[0.06]'
          }`}
        >
          <div className={`flex items-center gap-1.5 text-xs font-semibold ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
            <HelpCircle className={`w-3.5 h-3.5 ${isLight ? 'text-[var(--theme-info)]' : 'text-[#2997ff]'}`} />
            <span>Concept Overview</span>
          </div>
          <p className={`text-xs leading-relaxed ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
            {lesson.concept}
          </p>
        </div>

        {/* Card 2: Why It Matters */}
        {lesson.whyItMatters && (
          <div
            className={`p-4 rounded-xl border space-y-1.5 ${
              isLight
                ? 'bg-accent/60 border-primary/20'
                : 'rounded-2xl bg-amber-500/[0.04] border-amber-500/20'
            }`}
          >
            <div
              className={`flex items-center gap-1.5 text-xs font-semibold ${
                isLight ? 'text-accent-foreground' : 'text-amber-300'
              }`}
            >
              <Lightbulb className={`w-3.5 h-3.5 ${isLight ? 'text-primary' : 'text-[#ff9f0a]'}`} />
              <span>Why It Matters</span>
            </div>
            <p className={`text-xs leading-relaxed ${isLight ? 'text-foreground/85' : 'text-[#86868b]'}`}>
              {lesson.whyItMatters}
            </p>
          </div>
        )}

        {/* Card 3: Expected Console Output */}
        <div className="space-y-1.5">
          <div className={`flex items-center gap-1.5 text-xs font-semibold ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
            <Terminal className={`w-3.5 h-3.5 ${isLight ? 'text-primary' : 'text-[#30d158]'}`} />
            <span>Target Output</span>
          </div>
          <div
            className={`rounded-xl overflow-hidden border ${
              isLight
                ? 'border-border bg-secondary text-secondary-foreground'
                : 'rounded-2xl border-white/[0.08] bg-black/60'
            }`}
          >
            <pre
              className={`p-3.5 font-mono text-[11px] overflow-x-auto whitespace-pre leading-relaxed ${
                isLight ? 'text-secondary-foreground' : 'text-[#9cdcfe]'
              }`}
            >
              {lesson.expectedOutput}
            </pre>
          </div>
        </div>

        {/* Card 4: Developer Tips */}
        {lesson.keyTips && lesson.keyTips.length > 0 && (
          <div
            className={`p-4 rounded-xl border space-y-2 ${
              isLight
                ? 'bg-background border-border'
                : 'rounded-2xl bg-white/[0.02] border-white/[0.06]'
            }`}
          >
            <div className={`text-xs font-semibold ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
              Developer Tips
            </div>
            <ul className={`space-y-1.5 text-xs ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
              {lesson.keyTips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className={`font-bold ${isLight ? 'text-primary' : 'text-[#2997ff]'}`}>•</span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
