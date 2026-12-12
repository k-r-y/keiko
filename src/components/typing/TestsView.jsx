import React, { useState } from 'react';
import {
  Timer,
  Zap,
  Flame,
  Award,
  Clock,
  Play,
  CheckCircle2,
  ChevronRight,
  Sparkles,
  Code2,
  Target,
  Keyboard,
  Brackets,
} from 'lucide-react';
import { LANGUAGES, CURRICULUM } from '../../data/curriculum';
import { getTestHistory, getProblemKeys } from '../../utils/history';
import { SYMBOL_DRILLS, generateWeakKeysDrill } from '../../data/symbolDrills';
import TechIcon from '../TechIcon';

export default function TestsView({
  theme = {},
  currentLanguage = 'python',
  onSelectLanguage,
  onStartTest,
}) {
  const [activeTab, setActiveTab] = useState('benchmarks'); // 'benchmarks' | 'symbols'
  const [testCategory, setTestCategory] = useState('algo'); // 'basics' | 'algo' | 'advanced'
  const history = getTestHistory();
  const problemKeys = getProblemKeys().slice(0, 5);

  // Find best WPM for 60s, 180s, 300s
  const bestScores = {
    60: 0,
    180: 0,
    300: 0,
  };

  history.forEach((h) => {
    if (h.elapsedSeconds >= 45 && h.elapsedSeconds <= 75 && h.netWpm > bestScores[60]) {
      bestScores[60] = h.netWpm;
    }
    if (h.elapsedSeconds >= 165 && h.elapsedSeconds <= 195 && h.netWpm > bestScores[180]) {
      bestScores[180] = h.netWpm;
    }
    if (h.elapsedSeconds >= 280 && h.elapsedSeconds <= 320 && h.netWpm > bestScores[300]) {
      bestScores[300] = h.netWpm;
    }
  });

  const testModes = [
    {
      duration: 60,
      title: '1-Minute Sprint',
      desc: 'Rapid test measuring developer burst typing velocity on syntax, keywords, and function calls.',
      badge: 'Speed Test',
      icon: Zap,
      accentColor: 'text-[#30d158]',
      best: bestScores[60],
    },
    {
      duration: 180,
      title: '3-Minute Benchmark',
      desc: 'Standard developer speed benchmark evaluating consistent pace and syntax precision.',
      badge: 'Industry Standard',
      icon: Flame,
      accentColor: 'text-[#ff9f0a]',
      best: bestScores[180],
    },
    {
      duration: 300,
      title: '5-Minute Endurance',
      desc: 'Deep work stamina test typing multi-line algorithms, edge cases, and complex data structures.',
      badge: 'Full Benchmark',
      icon: Award,
      accentColor: 'text-[#bf5af2]',
      best: bestScores[300],
    },
  ];

  const handleLaunchBenchmark = (duration) => {
    const langLessons = CURRICULUM[currentLanguage] || CURRICULUM.python;
    
    let candidates = langLessons;
    if (testCategory === 'algo') {
      candidates = langLessons.filter((l) => l.category.toLowerCase().includes('algorithm') || l.category.toLowerCase().includes('data structure'));
    } else if (testCategory === 'basics') {
      candidates = langLessons.filter((l) => l.category.toLowerCase().includes('basic') || l.category.toLowerCase().includes('function'));
    } else if (testCategory === 'advanced') {
      candidates = langLessons.filter((l) => l.difficulty === 'advanced' || l.difficulty === 'intermediate');
    }

    if (candidates.length === 0) candidates = langLessons;

    // Build a continuous multi-snippet buffer so the user never runs out of code in a timed sprint
    const countNeeded = duration === 60 ? 4 : duration === 180 ? 8 : 12;
    const contents = [];
    for (let i = 0; i < countNeeded; i++) {
      contents.push(candidates[i % candidates.length].content);
    }

    const first = candidates[0];
    onStartTest({
      ...first,
      id: `timed-${currentLanguage}-${duration}-${Date.now()}`,
      title: `${duration / 60}m ${activeLangObj.name} Benchmark`,
      content: contents.join('\n\n'),
      timeLimit: duration,
      isTimedTest: true,
      task: `Maintain maximum velocity and accuracy throughout the ${duration}s continuous benchmark.`,
    });
  };

  const handleLaunchSymbolDrill = (drill) => {
    onStartTest({
      ...drill,
      timeLimit: 0,
      isTimedTest: false,
    });
  };

  const handleLaunchWeakKeys = () => {
    const drill = generateWeakKeysDrill(problemKeys);
    onStartTest({
      ...drill,
      timeLimit: 0,
      isTimedTest: false,
    });
  };

  const activeLangObj = LANGUAGES.find((l) => l.id === currentLanguage) || LANGUAGES[0];

  return (
    <div className="flex-1 flex flex-col h-full overflow-y-auto bg-black text-[#f5f5f7] font-sans p-4 sm:p-8 lg:p-12 gap-6 sm:gap-8 select-none">
      {/* 1. Apple Hero Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-6 border-b border-white/[0.08] shrink-0">
        <div>
          <span className="text-[11px] font-semibold text-[#86868b] uppercase tracking-wider font-mono">
            Speed & Precision Gym
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mt-1">
            Developer Benchmarks
          </h1>
          <p className="text-xs sm:text-sm text-[#86868b] mt-1.5 max-w-xl">
            Timed speed sprints on authentic multi-line programs, symbol muscle-memory drills, and adaptive weak-key rehabilitation.
          </p>
        </div>

        {/* Apple Segmented Switcher Capsule */}
        <div className="flex items-center p-1 rounded-full bg-white/[0.05] border border-white/[0.08] shrink-0">
          <button
            onClick={() => setActiveTab('benchmarks')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'benchmarks'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#86868b] hover:text-[#f5f5f7]'
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            <span>Timed Sprints</span>
          </button>
          <button
            onClick={() => setActiveTab('symbols')}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'symbols'
                ? 'bg-white text-black font-semibold shadow-sm'
                : 'text-[#86868b] hover:text-[#f5f5f7]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Symbol Blitz</span>
          </button>
        </div>
      </div>

      {/* 2. Adaptive Weak Keys Banner (Shows if user has recorded mistakes) */}
      {problemKeys.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-purple-500/10 via-sky-500/10 to-transparent border border-purple-500/20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start sm:items-center gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-purple-300 shrink-0">
              <Target className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-bold text-white tracking-tight">Adaptive Weak-Key Rehabilitation</h4>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono font-bold uppercase">Personalized</span>
              </div>
              <p className="text-xs text-[#86868b] mt-0.5">
                Top error keys detected: {problemKeys.map((k) => (
                  <span key={k.key} className="inline-block mx-1 px-1.5 py-0.2 rounded bg-white/10 font-mono font-bold text-white border border-white/15">
                    {k.key === ' ' ? 'Space' : k.key}
                  </span>
                ))}
              </p>
            </div>
          </div>

          <button
            onClick={handleLaunchWeakKeys}
            className="apple-button-primary px-4 py-2 text-xs font-semibold flex items-center gap-2 cursor-pointer shrink-0"
          >
            <span>Train Weak Keys</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* VIEW A: Timed Benchmarks */}
      {activeTab === 'benchmarks' && (
        <div className="space-y-6">
          {/* Language & Category Pickers */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06]">
            {/* Language Select Pill */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#86868b] uppercase tracking-wider font-mono">Language:</span>
              <div className="flex items-center gap-1.5 overflow-x-auto max-w-[70vw] sm:max-w-none">
                {LANGUAGES.slice(0, 6).map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => onSelectLanguage(lang.id)}
                    className={`px-3 py-1 rounded-full text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
                      currentLanguage === lang.id
                        ? 'bg-white text-black font-semibold shadow-sm'
                        : 'bg-white/[0.04] text-[#86868b] hover:text-white'
                    }`}
                  >
                    <TechIcon id={lang.id} className="w-3 h-3" />
                    <span>{lang.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Category Segmented */}
            <div className="flex items-center p-0.5 rounded-full bg-white/[0.04] border border-white/10 text-xs">
              {[
                { id: 'algo', label: 'Algorithms' },
                { id: 'basics', label: 'Basics & Flow' },
                { id: 'advanced', label: 'Advanced' },
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setTestCategory(cat.id)}
                  className={`px-3 py-1 rounded-full font-medium transition-all cursor-pointer ${
                    testCategory === cat.id ? 'bg-white text-black font-semibold' : 'text-[#86868b] hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* 3 Benchmark Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {testModes.map((mode) => {
              const Icon = mode.icon;
              return (
                <div
                  key={mode.duration}
                  className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between group shadow-xl relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center">
                        <Icon className={`w-5 h-5 ${mode.accentColor}`} />
                      </div>
                      <span className="text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full bg-white/[0.06] text-[#86868b]">
                        {mode.badge}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-white tracking-tight">{mode.title}</h3>
                      <p className="text-xs text-[#86868b] mt-1 leading-relaxed">{mode.desc}</p>
                    </div>

                    <div className="pt-2 flex items-center justify-between border-t border-white/[0.05] text-xs font-mono">
                      <span className="text-[#86868b]">Personal Best:</span>
                      <span className="font-bold text-white tabular-nums">
                        {mode.best > 0 ? `${mode.best} WPM` : '—'}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleLaunchBenchmark(mode.duration)}
                    className="mt-6 w-full py-2.5 rounded-2xl bg-white/[0.06] hover:bg-white text-white hover:text-black font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer group-hover:shadow-[0_2px_12px_rgba(255,255,255,0.2)]"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Launch {mode.duration}s Sprint</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* VIEW B: Symbol Blitz Gym */}
      {activeTab === 'symbols' && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-xs text-[#86868b] flex items-center gap-3">
            <Keyboard className="w-4 h-4 text-[#30d158] shrink-0" />
            <span>
              Targeted drills designed to overcome the 50% velocity drop when typing syntax delimiters, brackets, pointers, and logical operators.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SYMBOL_DRILLS.map((drill) => (
              <div
                key={drill.id}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.08] hover:border-white/20 transition-all flex flex-col justify-between group"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase font-bold text-[#30d158] px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                      {drill.language}
                    </span>
                    <span className="text-[10px] text-[#86868b] font-mono">{drill.difficulty}</span>
                  </div>

                  <h3 className="text-sm font-bold text-white tracking-tight">{drill.title}</h3>
                  <p className="text-xs text-[#86868b]">{drill.task}</p>

                  <div className="p-3 rounded-xl bg-black/60 border border-white/[0.06] overflow-x-auto">
                    <code className="text-[11px] font-mono text-slate-300 whitespace-pre">
                      {drill.content.split('\n').slice(0, 2).join('\n')}
                    </code>
                  </div>
                </div>

                <button
                  onClick={() => handleLaunchSymbolDrill(drill)}
                  className="mt-4 w-full py-2 rounded-xl bg-white/[0.06] hover:bg-white text-white hover:text-black font-semibold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Start Drill</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
