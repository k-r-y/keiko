import React from 'react';
import {
  CheckCircle2,
  XCircle,
  ArrowRight,
  Play,
  Trash2,
  AlertTriangle,
} from 'lucide-react';
import { getRunCommand } from '../utils/codeRunner';

export default function IDETerminalConsole({
  lesson,
  language,
  status,
  stats,
  userInput,
  targetText = '',
  onNextLesson,
  hasNextLesson,
  onRun,
  isExecuting = false,
  terminalExecution = null,
  onClearTerminal,
  theme = {},
}) {
  const isCompleted = status === 'completed';
  const isLight = Boolean(theme.isLight);
  const progressPct = targetText.length > 0 ? Math.round((userInput.length / targetText.length) * 100) : 0;
  const command = getRunCommand(language, lesson?.filename);

  return (
    <div
      className={`border-t flex flex-col font-mono text-xs select-none shrink-0 transition-colors ${
        isLight
          ? 'border-border bg-card text-card-foreground'
          : 'border-white/[0.08] bg-black/75 backdrop-blur-3xl'
      }`}
    >
      {/* 1. Terminal Header Bar */}
      <div
        className={`flex items-center justify-between px-3 sm:px-4 py-2 border-b gap-2 ${
          isLight
            ? 'bg-muted/60 border-border'
            : 'bg-white/[0.02] border-white/[0.05]'
        }`}
      >
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
          {/* macOS Terminal Window Controls */}
          <div className="hidden sm:flex items-center gap-1.5 pr-1 shrink-0">
            <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/70 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/70 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/70 shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)]" />
          </div>

          <div className={`flex items-center gap-1.5 text-xs font-mono min-w-0 ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
            <span className={`font-bold shrink-0 ${isLight ? 'text-primary' : 'text-[#30d158]'}`}>$</span>
            <span className={`font-medium max-w-[130px] sm:max-w-xs md:max-w-none truncate ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
              {command}
            </span>
          </div>

          {/* Terminal Run Button */}
          {onRun && (
            <button
              onClick={onRun}
              disabled={isExecuting}
              className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-sans font-medium transition-all ml-1 shrink-0 cursor-pointer ${
                isLight
                  ? isExecuting
                    ? 'bg-muted border-border text-muted-foreground opacity-60'
                    : 'bg-accent hover:bg-primary hover:text-primary-foreground border-primary/25 text-accent-foreground active:scale-95'
                  : isExecuting
                    ? 'bg-white/5 border-white/10 text-[#86868b] opacity-60'
                    : 'bg-white/[0.08] hover:bg-white/15 border-white/15 text-[#f5f5f7] shadow-sm hover:border-white/25 active:scale-95'
              }`}
              title="Run Code in Terminal (⌘Enter)"
            >
              <Play className={`w-2.5 h-2.5 fill-current ${isLight ? '' : 'text-[#30d158]'}`} />
              <span>Run</span>
            </button>
          )}

          {/* Terminal Clear Button */}
          {terminalExecution && onClearTerminal && !isExecuting && (
            <button
              onClick={onClearTerminal}
              className={`hidden md:flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] transition-colors cursor-pointer ${
                isLight
                  ? 'bg-background hover:bg-muted text-muted-foreground hover:text-foreground border border-border'
                  : 'bg-white/[0.04] hover:bg-white/[0.08] text-[#86868b] hover:text-[#f5f5f7]'
              }`}
              title="Clear terminal output"
            >
              <Trash2 className="w-2.5 h-2.5" />
              <span>Clear</span>
            </button>
          )}
        </div>

        {/* Right Status Indicator */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 font-sans">
          {isCompleted && hasNextLesson ? (
            <button
              onClick={onNextLesson}
              className={`flex items-center gap-1.5 px-3 sm:px-3.5 py-1 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                isLight
                  ? 'bg-primary text-primary-foreground hover:brightness-95 shadow-sm'
                  : 'apple-button-primary'
              }`}
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div className={`text-[11px] flex items-center gap-1.5 font-mono ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isExecuting
                    ? isLight ? 'bg-[var(--theme-info)] animate-ping' : 'bg-[#2997ff] animate-ping'
                    : terminalExecution
                    ? terminalExecution.exitCode === 0
                      ? isLight ? 'bg-primary' : 'bg-[#30d158]'
                      : isLight ? 'bg-destructive' : 'bg-rose-500'
                    : isCompleted
                    ? isLight ? 'bg-primary' : 'bg-[#30d158]'
                    : status === 'running'
                    ? isLight ? 'bg-[var(--theme-warning)] animate-pulse' : 'bg-[#ff9f0a] animate-pulse'
                    : isLight ? 'bg-muted-foreground/50' : 'bg-[#86868b]/60'
                }`}
              />
              <span className="max-w-[100px] sm:max-w-none truncate">
                {isExecuting
                  ? 'Executing...'
                  : terminalExecution
                  ? `Exit ${terminalExecution.exitCode}`
                  : isCompleted
                  ? 'Exit 0'
                  : status === 'running'
                  ? `${progressPct}% typed`
                  : 'Ready'}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* 2. Unified Console Output Area */}
      <div
        className={`p-3 sm:p-4 h-32 sm:h-40 overflow-y-auto font-mono text-xs leading-relaxed space-y-2.5 ${
          isLight ? 'text-foreground bg-card' : 'text-[#f5f5f7]'
        }`}
      >
        {isExecuting ? (
          <div className="space-y-2 py-1 animate-in fade-in duration-150">
            <div className={`flex items-center gap-2 text-xs font-mono ${isLight ? 'text-[var(--theme-info)]' : 'text-[#2997ff]'}`}>
              <span className={`w-2 h-2 rounded-full animate-ping ${isLight ? 'bg-[var(--theme-info)]' : 'bg-[#2997ff]'}`} />
              <span>Compiling and executing {lesson?.filename || 'program'}...</span>
            </div>
            <div className={`text-[11px] font-mono pl-4 ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
              $ {command}
            </div>
          </div>
        ) : terminalExecution ? (
          <div className="space-y-2.5 animate-in fade-in duration-200">
            <div className={`text-xs font-mono flex items-center gap-2 ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
              <span className={`font-bold ${isLight ? 'text-primary' : 'text-[#30d158]'}`}>$</span>
              <span>{terminalExecution.command}</span>
              <span className="text-[10px] opacity-60 ml-auto font-sans">
                {terminalExecution.executionTimeMs}ms
              </span>
            </div>

            {terminalExecution.success ? (
              <div className="space-y-2">
                <div className={`font-semibold flex items-center gap-2 font-sans text-xs ${isLight ? 'text-accent-foreground' : 'text-[#30d158]'}`}>
                  <CheckCircle2 className={`w-4 h-4 shrink-0 ${isLight ? 'text-primary' : 'text-[#30d158]'}`} />
                  <span>Program executed successfully (exit code 0):</span>
                </div>

                <pre
                  className={`whitespace-pre-wrap pl-3.5 border-l-2 font-mono text-xs p-3 rounded-xl border overflow-x-auto ${
                    isLight
                      ? 'text-foreground border-l-primary border-border bg-background'
                      : 'text-[#9cdcfe] border-[#30d158]/70 bg-white/[0.02] border-white/[0.06] rounded-2xl'
                  }`}
                >
                  {terminalExecution.output}
                </pre>

                {stats && (
                  <div className={`text-xs font-sans flex items-center gap-3 pt-0.5 ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
                    <span className={`font-semibold font-mono ${isLight ? 'text-primary' : 'text-[#30d158]'}`}>
                      {stats.netWpm} WPM
                    </span>
                    <span>•</span>
                    <span className={`font-mono ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
                      {stats.accuracy}% accuracy
                    </span>
                    <span>•</span>
                    <span className="font-mono">
                      {stats.elapsedSeconds}s elapsed
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-2">
                <div className={`font-semibold flex items-center gap-2 font-sans text-xs ${isLight ? 'text-destructive' : 'text-rose-400'}`}>
                  <XCircle className="w-4 h-4 shrink-0" />
                  <span>Execution terminated with error (exit code 1):</span>
                </div>

                <pre
                  className={`whitespace-pre-wrap pl-3.5 border-l-2 font-mono text-xs p-3 rounded-xl border overflow-x-auto ${
                    isLight
                      ? 'text-destructive border-l-destructive border-destructive/30 bg-destructive/5'
                      : 'text-rose-200/90 border-rose-500/80 bg-rose-500/5 border-rose-500/20 rounded-2xl'
                  }`}
                >
                  {terminalExecution.output}
                </pre>

                <div
                  className={`p-2.5 rounded-xl border flex items-center gap-2 text-[11px] font-sans ${
                    isLight
                      ? 'bg-muted/60 border-border text-muted-foreground'
                      : 'bg-white/[0.03] border-white/[0.06] text-[#86868b]'
                  }`}
                >
                  <AlertTriangle className={`w-3.5 h-3.5 shrink-0 ${isLight ? 'text-[var(--theme-warning)]' : 'text-amber-400'}`} />
                  <span>Review the compiler message above, fix the syntax in the editor, and run again.</span>
                </div>
              </div>
            )}
          </div>
        ) : isCompleted ? (
          <div className="space-y-2 animate-in fade-in duration-200">
            <div className={`font-semibold flex items-center gap-2 font-sans text-xs ${isLight ? 'text-accent-foreground' : 'text-[#30d158]'}`}>
              <CheckCircle2 className={`w-4 h-4 ${isLight ? 'text-primary' : 'text-[#30d158]'}`} />
              <span>Program executed successfully with exit code 0:</span>
            </div>

            <pre
              className={`whitespace-pre-wrap pl-3.5 border-l-2 font-mono text-xs p-3 rounded-xl border ${
                isLight
                  ? 'text-foreground border-l-primary border-border bg-background'
                  : 'text-[#9cdcfe] border-[#30d158]/70 bg-white/[0.02] border-white/[0.06] rounded-2xl'
              }`}
            >
              {lesson?.expectedOutput || 'Execution completed with return code 0.'}
            </pre>

            {stats && (
              <div className={`text-xs font-sans flex items-center gap-3 pt-0.5 ${isLight ? 'text-muted-foreground' : 'text-[#86868b]'}`}>
                <span className={`font-semibold font-mono ${isLight ? 'text-primary' : 'text-[#30d158]'}`}>
                  {stats.netWpm} WPM
                </span>
                <span>•</span>
                <span className={`font-mono ${isLight ? 'text-foreground' : 'text-[#f5f5f7]'}`}>
                  {stats.accuracy}% accuracy
                </span>
                <span>•</span>
                <span className="font-mono">
                  {stats.elapsedSeconds}s
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className={`font-mono text-xs flex flex-col justify-center h-full gap-1 pt-1 ${isLight ? 'text-muted-foreground' : 'text-[#86868b]/60'}`}>
            <div className={`flex items-center gap-2 ${isLight ? 'text-foreground' : 'text-[#86868b]'}`}>
              <span className={`font-bold ${isLight ? 'text-primary' : 'text-[#30d158]'}`}>$</span>
              <span>{command}</span>
            </div>
            <div className={`text-[11px] pl-4 font-sans ${isLight ? 'text-muted-foreground' : 'text-[#86868b]/50'}`}>
              Type code in the editor above, then click 'Run' or press ⌘Enter to execute.
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
