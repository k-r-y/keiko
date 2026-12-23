import React, { useRef, useEffect, useState, useMemo } from 'react';
import {
  Play,
  RotateCcw,
  Eye,
  Keyboard,
  Timer,
  ArrowRight,
  Pause,
  AlignLeft,
} from 'lucide-react';
import TechIcon from '../TechIcon';
import IDEKeyboardVisualizer from './IDEKeyboardVisualizer';
import { tokenizeCode, getTokenStyle } from '../../utils/syntaxHighlighter';

export default function IDEEditorView({
  theme = {},
  lesson,
  language,
  userInput,
  cursorIndex,
  status,
  onKeyDown,
  onBeforeInput,
  onInput,
  onCompositionEnd,
  onReset,
  onRun,
  fontSize,
  setFontSize,
  highContrast,
  setHighContrast,
  timeLimit = 0,
  timeLeft = 0,
  isExecuting = false,
  hasNextLesson = false,
  onNextLesson,
  isPaused = false,
  ghostIndex = 0,
  smartIndent = true,
  setSmartIndent,
}) {
  const containerRef = useRef(null);
  const hiddenInputRef = useRef(null);
  const activeCharRef = useRef(null);
  const [isFocused, setIsFocused] = useState(true);
  const [isKeyboardOpen, setIsKeyboardOpen] = useState(false);
  const isLight = Boolean(theme.isLight);

  useEffect(() => {
    hiddenInputRef.current?.focus();
  }, [lesson?.id]);

  useEffect(() => {
    if (activeCharRef.current && containerRef.current) {
      activeCharRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest',
      });
    }
  }, [cursorIndex]);

  useEffect(() => {
    const handleGuideShortcut = (e) => {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'j' || e.key === 'J')) {
        e.preventDefault();
        setIsKeyboardOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGuideShortcut);
    return () => window.removeEventListener('keydown', handleGuideShortcut);
  }, []);

  const handleContainerClick = () => {
    hiddenInputRef.current?.focus();
    setIsFocused(true);
  };

  const targetText = lesson?.content || '';
  const lines = targetText.split('\n');

  const charTokens = useMemo(() => {
    return tokenizeCode(targetText, language || lesson?.language || 'python');
  }, [targetText, language, lesson?.language]);

  if (!lesson) return null;

  const isTimed = timeLimit > 0;
  const timerMins = Math.floor(timeLeft / 60);
  const timerSecs = timeLeft % 60;
  const timerDisplay = `${timerMins}:${timerSecs < 10 ? '0' : ''}${timerSecs}`;
  const timerPercentage = isTimed ? (timeLeft / timeLimit) * 100 : 100;
  const isTimeCritical = isTimed && timeLeft <= 10;

  let currentOffset = 0;
  const lineStartIndices = lines.map((line) => {
    const start = currentOffset;
    currentOffset += line.length + 1;
    return start;
  });

  const fontClasses = {
    normal: 'text-xs sm:text-sm leading-relaxed',
    large: 'text-sm sm:text-base leading-loose tracking-normal',
    xl: 'text-base sm:text-lg leading-loose tracking-wide',
  }[fontSize] || 'text-sm sm:text-base leading-loose tracking-normal';

  const currentExpectedChar = targetText[cursorIndex] || '';

  return (
    <div className={`flex-1 flex flex-col min-w-0 ${theme.editorBg || 'bg-background'} overflow-hidden select-none font-mono transition-colors`}>
      {/* 1. Editor Tabs Bar */}
      <div
        className={`h-11 border-b flex items-center justify-between px-2.5 sm:px-3 shrink-0 ${
          isLight
            ? 'bg-card border-border'
            : 'bg-black/60 backdrop-blur-2xl border-white/[0.08]'
        }`}
      >
        {/* Active File Tab */}
        <div className="flex items-center h-full min-w-0">
          <div
            className={`flex items-center gap-2 px-2.5 sm:px-4 h-full border-r text-xs font-medium cursor-default transition-all ${
              isLight
                ? 'bg-background border-border text-foreground border-t-2 border-t-primary'
                : 'bg-white/[0.03] border-white/[0.08] text-[#f5f5f7] shadow-sm'
            }`}
          >
            <TechIcon id={language} className="w-3.5 h-3.5 shrink-0" />
            <span className="font-mono text-xs max-w-[80px] sm:max-w-none truncate">{lesson.filename || 'main.py'}</span>
            <span
              className={`w-1.5 h-1.5 rounded-full ml-0.5 shrink-0 ${
                isLight ? 'bg-primary' : 'bg-[#30d158] shadow-[0_0_6px_rgba(48,209,88,0.8)]'
              }`}
            />
          </div>
        </div>

        {/* Tab Right Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 font-sans shrink-0">
          {isTimed && (
            <div
              className={`flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 rounded-full font-mono text-xs font-semibold border transition-all ${
                isPaused
                  ? isLight
                    ? 'bg-accent text-accent-foreground border-primary/30 animate-pulse'
                    : 'bg-amber-500/10 text-amber-300 border-amber-500/40 animate-pulse'
                  : isTimeCritical
                    ? isLight
                      ? 'bg-destructive/15 text-destructive border-destructive/40 animate-pulse'
                      : 'bg-rose-500/20 text-rose-300 border-rose-500/50 animate-pulse'
                    : isLight
                      ? 'bg-muted text-foreground border-border'
                      : 'bg-white/[0.06] text-[#f5f5f7] border-white/10'
              }`}
              title={isPaused ? 'Timer Paused (Press any key to resume)' : 'Time Remaining'}
            >
              {isPaused ? <Pause className="w-3.5 h-3.5" /> : <Timer className="w-3.5 h-3.5" />}
              <span>{timerDisplay}</span>
              {isPaused && <span className="hidden sm:inline text-[10px] font-sans font-normal opacity-80">(Paused)</span>}
            </div>
          )}

          {/* Smart Indent Toggle */}
          {setSmartIndent && (
            <button
              onClick={() => setSmartIndent(!smartIndent)}
              className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                isLight
                  ? smartIndent
                    ? 'border-primary/30 bg-accent text-accent-foreground'
                    : 'border-border text-muted-foreground bg-muted/60 hover:text-foreground'
                  : smartIndent
                    ? 'border-sky-500/40 bg-sky-500/10 text-sky-300'
                    : 'border-white/10 text-[#86868b] bg-white/[0.03]'
              }`}
              title="Smart Auto-Indent on Enter"
            >
              <AlignLeft className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">{smartIndent ? 'Smart Indent' : 'Raw Indent'}</span>
            </button>
          )}

          {/* Keyboard Guide Toggle (⌘J) */}
          <button
            onClick={() => setIsKeyboardOpen((prev) => !prev)}
            className={`flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              isLight
                ? isKeyboardOpen
                  ? 'border-primary/30 bg-accent text-accent-foreground font-semibold'
                  : 'border-border text-muted-foreground hover:text-foreground bg-muted/60'
                : isKeyboardOpen
                  ? 'border-[#2997ff]/40 bg-[#2997ff]/15 text-[#2997ff] font-semibold'
                  : 'border-white/10 text-[#86868b] hover:text-[#f5f5f7] bg-white/[0.03]'
            }`}
            title="Toggle Visual Keyboard Guide (⌘J)"
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Key Guide</span>
          </button>

          {/* Contrast Toggle */}
          <button
            onClick={() => setHighContrast(!highContrast)}
            className={`flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              isLight
                ? highContrast
                  ? 'border-primary/30 bg-accent text-accent-foreground font-semibold'
                  : 'border-border text-muted-foreground hover:text-foreground bg-muted/60'
                : highContrast
                  ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300 font-semibold'
                  : 'border-white/10 text-[#86868b] hover:text-[#f5f5f7] bg-white/[0.03] hover:bg-white/[0.06]'
            }`}
            title="Toggle High Contrast"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Contrast</span>
          </button>

          {/* Font Size Capsule */}
          <div
            className={`hidden sm:flex items-center p-0.5 rounded-full border text-xs ${
              isLight ? 'bg-muted border-border' : 'bg-white/[0.05] border-white/10'
            }`}
          >
            {['normal', 'large', 'xl'].map((sz) => (
              <button
                key={sz}
                onClick={() => setFontSize(sz)}
                className={`px-2 py-0.5 rounded-full font-bold uppercase transition-all cursor-pointer ${
                  fontSize === sz
                    ? isLight
                      ? 'bg-primary text-primary-foreground shadow-sm'
                      : 'bg-white text-black shadow-sm'
                    : isLight
                      ? 'text-muted-foreground hover:text-foreground'
                      : 'text-[#86868b] hover:text-[#f5f5f7]'
                }`}
              >
                {sz === 'normal' ? 'A' : sz === 'large' ? 'A+' : 'A++'}
              </button>
            ))}
          </div>

          {/* Reset (Esc) */}
          <button
            onClick={onReset}
            className={`flex items-center gap-1.5 px-2 sm:px-3 py-1 rounded-full border text-xs font-medium transition-all cursor-pointer ${
              isLight
                ? 'bg-muted/70 hover:bg-muted text-muted-foreground hover:text-foreground border-border'
                : 'bg-white/[0.04] hover:bg-white/10 text-[#86868b] hover:text-[#f5f5f7] border-white/10'
            }`}
            title="Reset code (Esc)"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Reset</span>
          </button>

          {/* Run Button (Emerald CTA in AppBuildersPH) */}
          <button
            onClick={onRun}
            disabled={isExecuting}
            className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer tracking-tight transition-all ${
              isLight
                ? 'bg-primary text-primary-foreground hover:brightness-95 active:scale-[0.98] shadow-sm'
                : 'apple-button-primary'
            } ${isExecuting ? 'opacity-80 scale-95' : ''}`}
            title="Execute Code in Terminal (⌘Enter)"
          >
            {isExecuting ? (
              <>
                <span
                  className={`w-2.5 h-2.5 rounded-full border-2 border-t-transparent animate-spin ${
                    isLight ? 'border-primary-foreground' : 'border-black'
                  }`}
                />
                <span className="hidden sm:inline">Running...</span>
              </>
            ) : status === 'completed' ? (
              <>
                <RotateCcw className="w-3 h-3" />
                <span>Run</span>
              </>
            ) : (
              <>
                <Play className="w-3 h-3 fill-current" />
                <span>Run</span>
              </>
            )}
          </button>

          {/* Advance Button */}
          {status === 'completed' && hasNextLesson && onNextLesson && (
            <button
              onClick={onNextLesson}
              className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full font-semibold text-xs transition-all cursor-pointer animate-pulse ${
                isLight
                  ? 'bg-secondary text-secondary-foreground hover:opacity-90 shadow-sm'
                  : 'bg-[#30d158] hover:bg-[#28b84c] text-black shadow-[0_2px_10px_rgba(48,209,88,0.3)]'
              }`}
              title="Advance to next exercise"
            >
              <span>Next</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>

      {/* 2. Task Objective Banner */}
      <div
        className={`px-3 sm:px-6 py-2 border-b flex items-center justify-between text-xs font-sans shrink-0 gap-2 ${
          isLight
            ? 'bg-muted/50 border-border'
            : 'bg-white/[0.02] border-white/[0.06]'
        }`}
      >
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <span
            className={`font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-wider shrink-0 ${
              isLight ? 'text-primary' : 'text-[#30d158]'
            }`}
          >
            Objective
          </span>
          <span className={isLight ? 'text-muted-foreground shrink-0' : 'text-[#86868b] shrink-0'}>•</span>
          <span className={`font-medium truncate ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
            {lesson.task}
          </span>
        </div>

        {isPaused ? (
          <div
            className={`flex items-center gap-1.5 px-2.5 sm:px-3 py-0.5 rounded-full border font-sans text-[11px] sm:text-xs font-medium animate-pulse shrink-0 ${
              isLight
                ? 'bg-accent border-primary/30 text-accent-foreground'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-300'
            }`}
          >
            <Pause className="w-3 h-3" />
            <span className="hidden sm:inline">Idle pause • </span>
            <span>Type to resume</span>
          </div>
        ) : (
          <div className={`hidden md:flex items-center gap-2 text-[11px] font-mono shrink-0 ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
            <span
              className={`px-2 py-0.5 rounded-full border uppercase ${
                isLight ? 'bg-card border-border text-foreground' : 'bg-white/[0.05] border-white/10'
              }`}
            >
              {lesson.category}
            </span>
            <span>•</span>
            <span className="capitalize">{lesson.difficulty}</span>
          </div>
        )}
      </div>

      {/* Progress Line for Timed Tests */}
      {isTimed && (
        <div className={`w-full h-0.5 relative overflow-hidden ${isLight ? 'bg-muted' : 'bg-white/[0.05]'}`}>
          <div
            className={`h-full transition-all duration-1000 ease-linear ${
              isTimeCritical ? 'bg-destructive' : 'bg-primary'
            }`}
            style={{ width: `${timerPercentage}%` }}
          />
        </div>
      )}

      {/* 3. Code Area with Line Numbers */}
      <div
        ref={containerRef}
        onClick={handleContainerClick}
        className={`flex-1 p-3 sm:p-6 lg:p-8 ${fontClasses} overflow-y-auto overflow-x-auto cursor-text relative`}
      >
        <input
          ref={hiddenInputRef}
          type="text"
          inputMode="text"
          autoCapitalize="none"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
          data-gramm="false"
          data-gramm_editor="false"
          data-enable-grammarly="false"
          enterKeyHint="go"
          aria-label="Code Editor Typing Input"
          className="opacity-0 absolute top-0 left-0 w-px h-px pointer-events-none -z-10"
          onKeyDown={onKeyDown}
          onBeforeInput={onBeforeInput}
          onInput={onInput}
          onCompositionEnd={onCompositionEnd}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          autoFocus
        />

        {!isFocused && status !== 'completed' && (
          <div
            className={`absolute inset-0 backdrop-blur-md flex items-center justify-center z-20 animate-in fade-in duration-200 ${
              isLight ? 'bg-background/75' : 'bg-black/60'
            }`}
          >
            <div
              className={`px-6 py-3.5 rounded-full border text-xs font-sans flex items-center gap-2.5 shadow-xl ${
                isLight
                  ? 'border-border bg-card text-card-foreground'
                  : 'border-white/20 bg-[#121420]/90 text-[#f5f5f7] backdrop-blur-2xl'
              }`}
            >
              <Keyboard className={`w-4 h-4 ${isLight ? 'text-primary' : 'text-[#2997ff]'}`} />
              <span className="font-medium">Click to resume typing</span>
            </div>
          </div>
        )}

        {/* Code Table */}
        <div
          className={`table min-w-full border-collapse ${
            isLight ? 'bg-card rounded-xl border border-border p-4 shadow-[var(--theme-shadow-md)]' : ''
          }`}
        >
          {lines.map((lineStr, lineIdx) => {
            const lineStartIdx = lineStartIndices[lineIdx];
            const lineChars = lineStr.split('');
            const isLastLine = lineIdx === lines.length - 1;

            return (
              <div
                key={lineIdx}
                className={`table-row transition-colors ${
                  isLight ? 'hover:bg-muted/40' : 'hover:bg-white/[0.015]'
                }`}
              >
                <span
                  className={`table-cell pr-3 sm:pr-6 text-right select-none font-mono text-xs sm:text-sm align-top w-8 sm:w-12 border-r shrink-0 ${
                    isLight
                      ? 'text-muted-foreground/70 border-border'
                      : 'text-[#86868b]/70 border-white/[0.06]'
                  }`}
                >
                  {lineIdx + 1}
                </span>

                <span className="table-cell pl-3 sm:pl-5 align-top whitespace-pre font-mono">
                  {lineChars.map((char, charIdx) => {
                    const thisCharIdx = lineStartIdx + charIdx;
                    const hasBeenTyped = thisCharIdx < userInput.length;
                    const isCursor = thisCharIdx === cursorIndex;
                    const isGhostCursor = ghostIndex > 0 && thisCharIdx === ghostIndex && thisCharIdx > cursorIndex;
                    const isCorrect = hasBeenTyped && userInput[thisCharIdx] === char;
                    const isMistake = hasBeenTyped && !isCorrect;

                    const tokenType = charTokens[thisCharIdx] || 'plain';

                    let charClass = '';
                    if (isLight) {
                      if (isCorrect) {
                        charClass = 'text-accent-foreground font-semibold';
                      } else if (isMistake) {
                        charClass = 'text-[var(--theme-destructive-foreground)] bg-destructive px-0.5 rounded font-bold underline';
                      } else {
                        charClass = highContrast ? 'text-foreground/75' : 'text-muted-foreground/75';
                      }
                    } else if (isCorrect) {
                      charClass = getTokenStyle(tokenType, false, highContrast);
                    } else if (isMistake) {
                      charClass = 'text-white bg-[#ff453a] px-0.5 rounded font-bold underline decoration-[#ff9f0a]';
                    } else {
                      charClass = getTokenStyle(tokenType, true, highContrast);
                    }

                    return (
                      <span
                        key={charIdx}
                        ref={isCursor ? activeCharRef : null}
                        className={`relative inline-block whitespace-pre font-mono ${charClass} ${
                          isCursor
                            ? isLight
                              ? 'rounded-xs ring-2 ring-ring bg-accent text-accent-foreground font-bold'
                              : 'rounded-xs ring-2 ring-[#2997ff]/80 bg-white/20 text-white font-bold'
                            : ''
                        }`}
                      >
                        {isCursor && isFocused && (
                          <span
                            className={`absolute -left-[1px] top-0 bottom-0 w-[2.5px] ${
                              theme.cursor || 'bg-primary'
                            } animate-cursor-blink z-10`}
                          />
                        )}

                        {isGhostCursor && (
                          <span
                            className="absolute -left-[1px] top-0 bottom-0 w-[2px] bg-[var(--theme-info)]/80 z-0"
                            title="Personal Best Ghost Pace"
                          />
                        )}

                        {char === ' ' ? (
                          isMistake ? (
                            <span className="text-[var(--theme-destructive-foreground)] bg-destructive px-0.5 rounded font-bold underline">␣</span>
                          ) : (
                            ' '
                          )
                        ) : (
                          char
                        )}
                      </span>
                    );
                  })}

                  {!isLastLine && (() => {
                    const newlineIdx = lineStartIdx + lineChars.length;
                    const isCursor = newlineIdx === cursorIndex;
                    const isGhostCursor = ghostIndex > 0 && newlineIdx === ghostIndex && newlineIdx > cursorIndex;
                    const hasBeenTyped = newlineIdx < userInput.length;
                    const isCorrect = hasBeenTyped && userInput[newlineIdx] === '\n';
                    const isMistake = hasBeenTyped && !isCorrect;

                    return (
                      <span
                        key="newline"
                        ref={isCursor ? activeCharRef : null}
                        className={`relative inline-block text-xs font-mono ml-2.5 ${
                          isCorrect
                            ? isLight ? 'text-primary' : 'text-[#30d158]'
                            : isMistake
                              ? 'text-[var(--theme-destructive-foreground)] bg-destructive px-0.5 rounded font-bold'
                              : isLight ? 'text-muted-foreground/40' : 'text-[#86868b]/40'
                        } ${isCursor ? (isLight ? 'ring-2 ring-ring bg-accent' : 'ring-2 ring-[#2997ff]/80 bg-white/20') : ''}`}
                      >
                        {isCursor && isFocused && (
                          <span
                            className={`absolute -left-[1px] top-0 bottom-0 w-[2.5px] ${
                              theme.cursor || 'bg-primary'
                            } animate-cursor-blink z-10`}
                          />
                        )}

                        {isGhostCursor && (
                          <span className="absolute -left-[1px] top-0 bottom-0 w-[2px] bg-[var(--theme-info)]/80 z-0" />
                        )}
                        ↵
                      </span>
                    );
                  })()}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Docked Visual Touch-Typing Keyboard Guide */}
      <IDEKeyboardVisualizer
        targetChar={currentExpectedChar}
        isOpen={isKeyboardOpen}
        onClose={() => setIsKeyboardOpen(false)}
        theme={theme}
      />
    </div>
  );
}
