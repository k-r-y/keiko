import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  RotateCcw, 
  ArrowRight, 
  Share2, 
  Check, 
  Activity, 
  Zap, 
  CheckCircle2, 
  Clock, 
  Sparkles,
  TrendingUp,
  Copy,
  Code2,
} from 'lucide-react';

export default function ResultsModal({
  theme = {},
  stats = {},
  snippet,
  nextSnippet,
  onRestart,
  onNext,
  onViewStats,
  isOpen,
}) {
  const [copiedText, setCopiedText] = useState(false);
  const [copiedBadge, setCopiedBadge] = useState(false);
  const [activeTab, setActiveTab] = useState('summary'); // 'summary' | 'badge'

  const wpm = stats.netWpm || 0;
  const accuracy = stats.accuracy || 100;
  const elapsed = stats.elapsedSeconds || 0;
  const errors = stats.errorCount || 0;

  // Compute developer skill tier
  const getSkillTier = (speed) => {
    if (speed >= 90) return { title: 'Grandmaster 10x', color: 'text-purple-400 bg-purple-500/15 border-purple-500/30' };
    if (speed >= 70) return { title: 'Staff Engineer', color: 'text-sky-400 bg-sky-500/15 border-sky-500/30' };
    if (speed >= 50) return { title: 'Senior Developer', color: 'text-[#30d158] bg-[#30d158]/15 border-[#30d158]/30' };
    if (speed >= 35) return { title: 'Core Contributor', color: 'text-amber-400 bg-amber-500/15 border-amber-500/30' };
    return { title: 'Apprentice Typist', color: 'text-slate-400 bg-white/10 border-white/15' };
  };

  const skillTier = getSkillTier(wpm);

  useEffect(() => {
    if (isOpen) {
      if (wpm >= 25 || accuracy >= 90) {
        confetti({
          particleCount: 75,
          spread: 65,
          origin: { y: 0.6 },
          colors: ['#ffffff', '#2997ff', '#30d158', '#ffd60a', '#bf5af2'],
        });
      }
    }
  }, [isOpen, wpm, accuracy]);

  if (!isOpen) return null;

  const handleShare = () => {
    const text = `⚡ Keiko IDE Verified Speed Report\n• Module: ${snippet?.filename || snippet?.title}\n• Velocity: ${wpm} WPM (${skillTier.title})\n• Precision: ${accuracy}%\n• Time: ${elapsed}s • Errors: ${errors}\nMaster coding muscle memory with real syntax: https://keiko.dev`;
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  const handleCopyBadge = () => {
    const lang = snippet?.language || 'code';
    const badgeMarkdown = `[![Keiko Speed](https://img.shields.io/badge/Keiko_Speed-${wpm}_WPM-30d158?style=for-the-badge&logo=${lang}&logoColor=white)](https://keiko.dev)`;
    navigator.clipboard.writeText(badgeMarkdown);
    setCopiedBadge(true);
    setTimeout(() => setCopiedBadge(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-3xl animate-in fade-in duration-200">
      <div className="w-full max-w-lg apple-glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 font-sans relative overflow-hidden border border-white/15 shadow-[0_24px_80px_rgba(0,0,0,0.9)]">
        {/* Top Specular Ambient Glow */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/50 to-transparent" />

        {/* Header */}
        <div className="flex items-center justify-between pb-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-white shadow-inner">
              <Sparkles className="w-5 h-5 text-[#30d158]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  Exercise Verified
                </h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase font-mono tracking-wider border ${skillTier.color}`}>
                  {skillTier.title}
                </span>
              </div>
              <p className="text-xs text-[#86868b] mt-0.5 truncate max-w-[240px] sm:max-w-xs">
                {snippet?.title || 'Code Exercise'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs text-[#86868b] hover:text-white transition-all cursor-pointer font-medium"
              title="Copy shareable report text"
            >
              {copiedText ? <Check className="w-3.5 h-3.5 text-[#30d158]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copiedText ? 'Copied' : 'Share'}</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation: Summary vs GitHub Badge */}
        <div className="flex items-center justify-center my-4">
          <div className="flex items-center p-0.5 rounded-full bg-white/[0.05] border border-white/10 text-xs">
            <button
              onClick={() => setActiveTab('summary')}
              className={`px-3 py-1 rounded-full font-medium transition-all cursor-pointer ${
                activeTab === 'summary' ? 'bg-white text-black font-semibold' : 'text-[#86868b] hover:text-white'
              }`}
            >
              Speed Metrics
            </button>
            <button
              onClick={() => setActiveTab('badge')}
              className={`px-3 py-1 rounded-full font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'badge' ? 'bg-white text-black font-semibold' : 'text-[#86868b] hover:text-white'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>GitHub Badge</span>
            </button>
          </div>
        </div>

        {activeTab === 'summary' && (
          <>
            {/* Apple Bento KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 my-4">
              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-1">
                <div className="flex items-center gap-1 text-[11px] text-[#86868b] font-medium">
                  <Zap className="w-3 h-3 text-[#30d158]" />
                  <span>Velocity</span>
                </div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {wpm} <span className="text-[10px] text-[#86868b] font-sans font-normal">WPM</span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-1">
                <div className="flex items-center gap-1 text-[11px] text-[#86868b] font-medium">
                  <CheckCircle2 className="w-3 h-3 text-[#2997ff]" />
                  <span>Accuracy</span>
                </div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {accuracy}<span className="text-[10px] text-[#86868b] font-sans font-normal">%</span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-1">
                <div className="flex items-center gap-1 text-[11px] text-[#86868b] font-medium">
                  <Clock className="w-3 h-3 text-[#ff9f0a]" />
                  <span>Duration</span>
                </div>
                <div className="text-2xl font-bold font-mono text-white tabular-nums">
                  {elapsed}<span className="text-[10px] text-[#86868b] font-sans font-normal">s</span>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] space-y-1">
                <div className="flex items-center gap-1 text-[11px] text-[#86868b] font-medium">
                  <Activity className="w-3 h-3 text-[#bf5af2]" />
                  <span>Errors</span>
                </div>
                <div className={`text-2xl font-bold font-mono tabular-nums ${errors > 0 ? 'text-[#ff453a]' : 'text-[#30d158]'}`}>
                  {errors}
                </div>
              </div>
            </div>

            {/* Expected Terminal Output Verified */}
            <div className="p-3.5 rounded-2xl bg-black/60 border border-white/[0.08] mb-5 space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="flex items-center gap-1.5 font-medium text-[#30d158]">
                  <Check className="w-3.5 h-3.5" />
                  <span>Program Executed & Verified (Exit 0)</span>
                </span>
                <span className="font-mono text-[10px] text-[#86868b]">{snippet?.filename || 'main'}</span>
              </div>
              <pre className="text-xs font-mono text-[#9cdcfe] bg-white/[0.02] p-2.5 rounded-xl border border-white/5 overflow-x-auto whitespace-pre max-h-24">
                {snippet?.expectedOutput || 'Execution completed with return code 0.'}
              </pre>
            </div>
          </>
        )}

        {activeTab === 'badge' && (
          <div className="p-4 rounded-2xl bg-black/60 border border-white/[0.08] mb-5 space-y-3">
            <div className="text-xs text-[#86868b]">
              Showcase your verified velocity on your GitHub Profile README:
            </div>
            {/* Visual Badge Preview */}
            <div className="flex items-center justify-center p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <div className="inline-flex rounded-md overflow-hidden text-xs font-mono font-bold shadow-md">
                <span className="bg-[#24292e] text-white px-2.5 py-1">KEIKO SPEED</span>
                <span className="bg-[#30d158] text-black px-2.5 py-1">{wpm} WPM</span>
              </div>
            </div>

            <button
              onClick={handleCopyBadge}
              className="w-full py-2.5 rounded-xl bg-white/[0.08] hover:bg-white text-white hover:text-black font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {copiedBadge ? <Check className="w-3.5 h-3.5 text-[#30d158]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedBadge ? 'Badge Markdown Copied!' : 'Copy Markdown Badge for GitHub'}</span>
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-2 gap-2 flex-wrap sm:flex-nowrap">
          <div className="flex items-center gap-2">
            <button
              onClick={onRestart}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs font-medium text-[#f5f5f7] transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#86868b]" />
              <span>Retry</span>
            </button>

            {onViewStats && (
              <button
                onClick={onViewStats}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.05] hover:bg-white/10 border border-white/10 text-xs font-medium text-[#f5f5f7] transition-all cursor-pointer"
              >
                <TrendingUp className="w-3.5 h-3.5 text-[#2997ff]" />
                <span>Analytics</span>
              </button>
            )}
          </div>

          <button
            onClick={onNext}
            className="apple-button-primary flex items-center gap-2 px-6 py-2.5 text-xs font-semibold cursor-pointer"
          >
            <span>{nextSnippet ? `Next: ${nextSnippet.filename}` : 'Next Lesson'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
